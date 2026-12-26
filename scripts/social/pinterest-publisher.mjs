import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const ENV_PATH = path.join(ROOT, ".env.local");
const API_BASE = "https://api.pinterest.com/v5";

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

async function pinFetch(endpoint, options = {}) {
  const token = process.env.PINTEREST_ACCESS_TOKEN;
  const res = await fetch(`${API_BASE}/${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Pinterest API error (${res.status}): ${data.message || JSON.stringify(data)}`);
  }
  return data;
}

async function verifyConnection() {
  const { PINTEREST_ACCESS_TOKEN, PINTEREST_BOARD_ID } = process.env;
  if (!PINTEREST_ACCESS_TOKEN || !PINTEREST_BOARD_ID) {
    throw new Error("Missing PINTEREST_ACCESS_TOKEN or PINTEREST_BOARD_ID in .env.local");
  }
  const user = await pinFetch("user_account");
  const board = await pinFetch(`boards/${PINTEREST_BOARD_ID}`);
  console.log(`Pinterest OK: @${user.username} | Board: "${board.name}" (ID: ${board.id})`);
}

async function publishPin(manifest) {
  const boardId = process.env.PINTEREST_BOARD_ID;
  const pin = manifest.pinterest;
  if (!pin || pin.enabled === false) {
    console.log("Pinterest skipped (disabled in manifest).");
    return;
  }

  const body = {
    board_id: boardId,
    title: pin.title,
    description: pin.description,
    link: pin.link || manifest.url,
    media_source: {
      source_type: "image_url",
      url: pin.imageUrl,
    },
  };

  const result = await pinFetch("pins", {
    method: "POST",
    body: JSON.stringify(body),
  });
  console.log(`Pinterest Pin published! Pin ID: ${result.id}`);
  return result;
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
    console.log("  node scripts/social/pinterest-publisher.mjs --verify");
    console.log("  node scripts/social/pinterest-publisher.mjs --dry-run <manifest.json>");
    console.log("  node scripts/social/pinterest-publisher.mjs --publish <manifest.json>");
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(path.resolve(manifestPath), "utf8"));
  if (!args.includes("--publish")) {
    console.log("=== DRY RUN (nothing published) ===");
    console.log("Pinterest:", manifest.pinterest);
    return;
  }

  await verifyConnection();
  await publishPin(manifest);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
