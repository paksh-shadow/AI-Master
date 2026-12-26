import fs from "fs";
import path from "path";
import http from "http";
import { spawn } from "child_process";

const ROOT = process.cwd();
const CLIENT_PATH = path.join(ROOT, "scripts", "social", "youtube-client.json");
const TOKEN_PATH = path.join(ROOT, "scripts", "social", "youtube-token.json");

const SCOPES = [
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/youtube.readonly",
];

function loadClient() {
  if (!fs.existsSync(CLIENT_PATH)) {
    throw new Error(`Missing ${CLIENT_PATH}. Download your OAuth Desktop client JSON first.`);
  }
  const raw = JSON.parse(fs.readFileSync(CLIENT_PATH, "utf8"));
  const cfg = raw.installed || raw.web;
  if (!cfg?.client_id || !cfg?.client_secret) {
    throw new Error("Invalid youtube-client.json: expected installed.client_id and client_secret.");
  }
  return cfg;
}

function loadToken() {
  if (!fs.existsSync(TOKEN_PATH)) {
    throw new Error(
      `Missing ${TOKEN_PATH}. Run once first:\n  node scripts/social/youtube-publisher.mjs --auth`
    );
  }
  return JSON.parse(fs.readFileSync(TOKEN_PATH, "utf8"));
}

function saveToken(tokenData) {
  fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokenData, null, 2), "utf8");
}

function openBrowser(url) {
  if (process.platform === "win32") {
    // Avoid cmd.exe /c start because it splits URLs on unescaped '&' characters.
    spawn(
      "powershell.exe",
      ["-NoProfile", "-WindowStyle", "Hidden", "-Command", "Start-Process -FilePath $env:YOUTUBE_OAUTH_URL"],
      {
        env: { ...process.env, YOUTUBE_OAUTH_URL: url },
        detached: true,
        stdio: "ignore",
      }
    ).unref();
  } else if (process.platform === "darwin") {
    spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
  } else {
    spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
  }
}

async function exchangeCodeForToken(cfg, code, redirectUri) {
  const body = new URLSearchParams({
    code,
    client_id: cfg.client_id,
    client_secret: cfg.client_secret,
    redirect_uri: redirectUri,
    grant_type: "authorization_code",
  });
  const res = await fetch(cfg.token_uri || "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(`OAuth token exchange failed: ${data.error_description || data.error || res.status}`);
  }
  return {
    ...data,
    obtained_at: Date.now(),
  };
}

async function getValidAccessToken() {
  const cfg = loadClient();
  const token = loadToken();
  const expiresMs = (token.expires_in || 3600) * 1000;
  const stillValid = token.access_token && token.obtained_at && Date.now() < token.obtained_at + expiresMs - 60_000;
  if (stillValid) return token.access_token;

  if (!token.refresh_token) {
    throw new Error(
      "Saved youtube-token.json has no refresh_token. Re-run:\n  node scripts/social/youtube-publisher.mjs --auth"
    );
  }

  const body = new URLSearchParams({
    client_id: cfg.client_id,
    client_secret: cfg.client_secret,
    refresh_token: token.refresh_token,
    grant_type: "refresh_token",
  });
  const res = await fetch(cfg.token_uri || "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(`Token refresh failed: ${data.error_description || data.error || res.status}`);
  }

  const updated = {
    ...token,
    access_token: data.access_token,
    expires_in: data.expires_in || 3600,
    obtained_at: Date.now(),
  };
  saveToken(updated);
  return updated.access_token;
}

async function verifyChannel(accessTokenOverride = null) {
  const accessToken = accessTokenOverride || (await getValidAccessToken());
  const res = await fetch(
    "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true",
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(`YouTube API error: ${data.error?.message || res.status}`);
  }
  const ch = data.items?.[0];
  if (!ch) {
    throw new Error("No YouTube channel found on this Google account. Create a channel on YouTube first.");
  }
  console.log(
    `YouTube OK: ${ch.snippet.title} (ID: ${ch.id}, handle: ${ch.snippet.customUrl || "none"}, videos: ${ch.statistics?.videoCount ?? "?"}, subs: ${ch.statistics?.subscriberCount ?? "?"})`
  );
  return ch;
}

async function runAuth() {
  const cfg = loadClient();
  const server = http.createServer();

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const redirectUri = `http://localhost:${port}`;

  const authUrl = new URL(cfg.auth_uri || "https://accounts.google.com/o/oauth2/auth");
  authUrl.searchParams.set("client_id", cfg.client_id);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", SCOPES.join(" "));
  authUrl.searchParams.set("access_type", "offline");
  authUrl.searchParams.set("prompt", "consent");

  console.log("\n=== YouTube OAuth Login ===");
  console.log("Browser khul raha hai — apna YouTube wala Google account select karke Allow dabao.");
  console.log("Agar browser na khule to ye URL manually open karo:\n");
  console.log(authUrl.toString());
  console.log("");

  const code = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      server.close();
      reject(new Error("Timed out after 5 minutes waiting for Google login."));
    }, 5 * 60 * 1000);

    server.on("request", (req, res) => {
      const reqUrl = new URL(req.url || "/", `http://localhost:${port}`);
      const error = reqUrl.searchParams.get("error");
      const authCode = reqUrl.searchParams.get("code");

      if (error) {
        clearTimeout(timer);
        res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<h2>YouTube Auth Cancelled</h2><p>${error}</p>`);
        server.close();
        reject(new Error(`Google OAuth error: ${error}`));
        return;
      }

      if (authCode) {
        clearTimeout(timer);
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(
          `<h2>AI Master YouTube Connected!</h2><p>Ab is tab ko band karke VS Code / chat par wapas aa jao.</p>`
        );
        server.close();
        resolve(authCode);
        return;
      }

      res.writeHead(404);
      res.end();
    });

    openBrowser(authUrl.toString());
  });

  const tokenData = await exchangeCodeForToken(cfg, code, redirectUri);
  if (!tokenData.refresh_token) {
    console.warn("Warning: Google did not return a refresh_token. Try revoking app access and running --auth again.");
  }
  saveToken(tokenData);
  console.log("Saved token to scripts/social/youtube-token.json (gitignored).");
  await verifyChannel(tokenData.access_token);
}

async function publishShort(manifest) {
  const yt = manifest.youtube;
  if (!yt || yt.enabled === false) {
    console.log("YouTube skipped (disabled in manifest).");
    return null;
  }

  const videoPath = path.resolve(ROOT, yt.videoFile || "");
  if (!yt.videoFile || !fs.existsSync(videoPath)) {
    throw new Error(`YouTube video file not found: ${videoPath}`);
  }

  const stat = fs.statSync(videoPath);
  const accessToken = await getValidAccessToken();
  const title = (yt.title || manifest.title || "AI Master Short").slice(0, 100);
  const rawDesc = yt.description || "";
  const description = rawDesc.includes("#Shorts") ? rawDesc : `${rawDesc}\n\n#Shorts`.trim();

  const metadata = {
    snippet: {
      title,
      description,
      tags: yt.tags || ["AI", "AIMaster", "Shorts", "Hinglish"],
      categoryId: String(yt.categoryId || "28"), // 28 = Science & Technology
      defaultLanguage: "hi",
      defaultAudioLanguage: "hi",
    },
    status: {
      privacyStatus: yt.privacyStatus || "private",
      selfDeclaredMadeForKids: false,
    },
  };

  // Step 1: Start resumable upload session
  const initRes = await fetch(
    "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Length": String(stat.size),
        "X-Upload-Content-Type": "video/mp4",
      },
      body: JSON.stringify(metadata),
    }
  );
  if (!initRes.ok) {
    const errText = await initRes.text();
    throw new Error(`YouTube resumable init failed (${initRes.status}): ${errText}`);
  }
  const uploadUrl = initRes.headers.get("location");
  if (!uploadUrl) {
    throw new Error("YouTube resumable init returned no upload location header.");
  }

  // Step 2: Upload MP4 bytes
  const videoBytes = fs.readFileSync(videoPath);
  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Length": String(stat.size),
      "Content-Type": "video/mp4",
    },
    body: videoBytes,
  });
  const uploaded = await uploadRes.json();
  if (!uploadRes.ok || uploaded.error) {
    throw new Error(`YouTube upload failed (${uploadRes.status}): ${uploaded.error?.message || JSON.stringify(uploaded)}`);
  }

  const shortUrl = `https://youtube.com/shorts/${uploaded.id}`;
  console.log(`YouTube Short uploaded! (${metadata.status.privacyStatus}) ${shortUrl}`);
  return uploaded;
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes("--auth")) {
    await runAuth();
    return;
  }

  if (args.includes("--verify")) {
    await verifyChannel();
    return;
  }

  const manifestPath = args.find((a) => !a.startsWith("--"));
  if (!manifestPath) {
    console.log("Usage:");
    console.log("  node scripts/social/youtube-publisher.mjs --auth");
    console.log("  node scripts/social/youtube-publisher.mjs --verify");
    console.log("  node scripts/social/youtube-publisher.mjs --dry-run <manifest.json>");
    console.log("  node scripts/social/youtube-publisher.mjs --publish <manifest.json>");
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(path.resolve(manifestPath), "utf8"));
  if (!args.includes("--publish")) {
    console.log("=== DRY RUN (nothing uploaded) ===");
    console.log("YouTube:", manifest.youtube);
    return;
  }

  await verifyChannel();
  await publishShort(manifest);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
