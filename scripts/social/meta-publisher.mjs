import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const ENV_PATH = path.join(ROOT, ".env.local");
const GRAPH_VERSION = "v21.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

function loadEnvLocal() {
  if (!fs.existsSync(ENV_PATH)) return;
  const content = fs.readFileSync(ENV_PATH, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function graphFetch(endpoint, options = {}, tokenOverride = null) {
  const token = tokenOverride || process.env.META_PAGE_ACCESS_TOKEN;
  const sep = endpoint.includes("?") ? "&" : "?";
  const url = `${GRAPH_BASE}/${endpoint}${options.method === "POST" ? "" : `${sep}access_token=${encodeURIComponent(token)}`}`;

  const fetchOpts = { ...options };
  if (options.method === "POST") {
    const body = options.body instanceof URLSearchParams ? options.body : new URLSearchParams(options.body || {});
    body.set("access_token", token);
    fetchOpts.body = body;
  }

  const res = await fetch(url, fetchOpts);
  const data = await res.json();
  if (!res.ok || data.error) {
    const msg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(`Meta Graph API error: ${msg}`);
  }
  return data;
}

async function resolvePageToken() {
  const pageId = process.env.META_PAGE_ID;
  const envToken = process.env.META_PAGE_ACCESS_TOKEN;
  try {
    const dbg = await graphFetch(
      `debug_token?input_token=${encodeURIComponent(envToken)}`,
      {},
      envToken
    );
    if (dbg?.data?.type === "PAGE") return envToken;
  } catch {
    // ignore debug errors and try me/accounts fallback
  }
  try {
    const acc = await graphFetch(`me/accounts?fields=id,name,access_token`, {}, envToken);
    const match = (acc.data || []).find((p) => String(p.id) === String(pageId));
    if (match?.access_token) return match.access_token;
  } catch {
    // ignore
  }
  return null;
}

async function verifyConnection() {
  const { META_PAGE_ACCESS_TOKEN, META_PAGE_ID, META_IG_USER_ID } = process.env;
  if (!META_PAGE_ACCESS_TOKEN || !META_PAGE_ID || !META_IG_USER_ID) {
    console.error("Missing required env vars in .env.local:");
    if (!META_PAGE_ACCESS_TOKEN) console.error("  - META_PAGE_ACCESS_TOKEN");
    if (!META_PAGE_ID) console.error("  - META_PAGE_ID");
    if (!META_IG_USER_ID) console.error("  - META_IG_USER_ID");
    process.exit(1);
  }

  const page = await graphFetch(`${META_PAGE_ID}?fields=id,name`);
  console.log(`Facebook Page OK: ${page.name} (ID: ${page.id})`);

  const ig = await graphFetch(`${META_IG_USER_ID}?fields=id,username,media_count`);
  console.log(`Instagram OK: @${ig.username} (ID: ${ig.id}, posts: ${ig.media_count ?? "?"})`);
}

async function waitForIgContainer(containerId, maxTries = 12) {
  for (let i = 0; i < maxTries; i++) {
    const status = await graphFetch(`${containerId}?fields=status_code`);
    if (status.status_code === "FINISHED") return;
    if (status.status_code === "ERROR") {
      throw new Error(`Instagram container ${containerId} failed processing.`);
    }
    await new Promise((r) => setTimeout(r, 2500));
  }
  throw new Error(`Timed out waiting for Instagram container ${containerId}`);
}

async function publishFacebook(manifest) {
  const pageId = process.env.META_PAGE_ID;
  const pageToken = await resolvePageToken();
  if (!pageToken) {
    console.warn(
      "SKIPPED Facebook Page: META_PAGE_ACCESS_TOKEN is a USER token (not a PAGE token). " +
        "Add a Page Access Token from Graph API Explorer (User or Page -> AI Master) to publish to Facebook."
    );
    return { skipped: true, reason: "Requires PAGE access token" };
  }
  const payload = {
    message: manifest.facebook.caption,
  };
  if (manifest.facebook.link) {
    payload.link = manifest.facebook.link;
  }
  const result = await graphFetch(
    `${pageId}/feed`,
    {
      method: "POST",
      body: payload,
    },
    pageToken
  );
  console.log(`Facebook published! Post ID: ${result.id}`);
  return result;
}

async function publishInstagram(manifest) {
  const igId = process.env.META_IG_USER_ID;
  const images = manifest.instagram.imageUrls || [];
  if (images.length === 0) {
    throw new Error("Instagram manifest requires at least 1 public HTTPS image URL.");
  }

  let creationId;
  if (images.length === 1) {
    const single = await graphFetch(`${igId}/media`, {
      method: "POST",
      body: {
        image_url: images[0],
        caption: manifest.instagram.caption,
      },
    });
    await waitForIgContainer(single.id);
    creationId = single.id;
  } else {
    const childIds = [];
    for (const imgUrl of images) {
      const child = await graphFetch(`${igId}/media`, {
        method: "POST",
        body: {
          image_url: imgUrl,
          is_carousel_item: "true",
        },
      });
      await waitForIgContainer(child.id);
      childIds.push(child.id);
    }

    const carousel = await graphFetch(`${igId}/media`, {
      method: "POST",
      body: {
        media_type: "CAROUSEL",
        children: childIds.join(","),
        caption: manifest.instagram.caption,
      },
    });
    await waitForIgContainer(carousel.id);
    creationId = carousel.id;
  }

  const published = await graphFetch(`${igId}/media_publish`, {
    method: "POST",
    body: { creation_id: creationId },
  });
  console.log(`Instagram published! Media ID: ${published.id}`);
  return published;
}

async function main() {
  loadEnvLocal();
  const args = process.argv.slice(2);

  if (args.includes("--verify")) {
    await verifyConnection();
    return;
  }

  const manifestPath = args.find((a) => !a.startsWith("--"));
  if (!manifestPath) {
    console.log("Usage:");
    console.log("  node scripts/social/meta-publisher.mjs --verify");
    console.log("  node scripts/social/meta-publisher.mjs --dry-run <manifest.json>");
    console.log("  node scripts/social/meta-publisher.mjs --publish <manifest.json>");
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(path.resolve(manifestPath), "utf8"));
  const isDry = !args.includes("--publish");

  if (isDry) {
    console.log("=== DRY RUN (nothing published) ===");
    console.log("Facebook:", manifest.facebook);
    console.log("Instagram:", manifest.instagram);
    return;
  }

  await verifyConnection();
  if (manifest.facebook?.enabled !== false) {
    await publishFacebook(manifest);
  }
  if (manifest.instagram?.enabled !== false) {
    await publishInstagram(manifest);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
