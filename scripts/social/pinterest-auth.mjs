import fs from "fs";
import path from "path";
import http from "http";
import crypto from "crypto";
import { spawn } from "child_process";

const ROOT = process.cwd();
const ENV_PATH = path.join(ROOT, ".env.local");
const SCOPES = ["user_accounts:read", "boards:read", "boards:write", "pins:read", "pins:write"];
const DEFAULT_REDIRECT = "http://localhost:3333/callback";

function loadEnvLocal() {
  if (!fs.existsSync(ENV_PATH)) return;
  const content = fs.readFileSync(ENV_PATH, "utf8").replace(/^\uFEFF/, "");
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "").trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

function upsertEnvLocal(updates) {
  let content = fs.existsSync(ENV_PATH) ? fs.readFileSync(ENV_PATH, "utf8") : "";
  for (const [key, val] of Object.entries(updates)) {
    const regex = new RegExp(`^${key}=.*$`, "m");
    if (regex.test(content)) {
      content = content.replace(regex, `${key}=${val}`);
    } else {
      content = `${content.trimEnd()}\n${key}=${val}\n`;
    }
  }
  fs.writeFileSync(ENV_PATH, content, "utf8");
}

function openBrowser(url) {
  if (process.platform === "win32") {
    // Avoid cmd.exe /c start because it splits URLs on unescaped '&' characters.
    // Passing the URL via an environment variable to PowerShell preserves all query parameters verbatim.
    spawn(
      "powershell.exe",
      ["-NoProfile", "-WindowStyle", "Hidden", "-Command", "Start-Process -FilePath $env:PINTEREST_OAUTH_URL"],
      {
        env: { ...process.env, PINTEREST_OAUTH_URL: url },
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

function buildAuthUrl(appId, redirectUri, state) {
  const params = new URLSearchParams({
    client_id: appId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: SCOPES.join(","),
    state,
  });
  return `https://www.pinterest.com/oauth/?${params.toString()}`;
}

function validateAuthUrl(authUrlString, expectedRedirectUri) {
  const parsed = new URL(authUrlString);
  const p = parsed.searchParams;
  const scopeList = (p.get("scope") || "").split(",").filter(Boolean);
  const missingScopes = SCOPES.filter((s) => !scopeList.includes(s));
  const checks = {
    originAndPath: `${parsed.origin}${parsed.pathname}` === "https://www.pinterest.com/oauth/",
    hasClientId: Boolean(p.get("client_id")),
    responseTypeIsCode: p.get("response_type") === "code",
    redirectUriMatches: p.get("redirect_uri") === expectedRedirectUri,
    hasAllScopes: missingScopes.length === 0,
    hasState: Boolean(p.get("state")),
  };
  const failed = Object.entries(checks)
    .filter(([, ok]) => !ok)
    .map(([name]) => name);
  if (failed.length > 0) {
    throw new Error(`Invalid Pinterest OAuth URL (failed checks: ${failed.join(", ")})`);
  }
  return {
    base: `${parsed.origin}${parsed.pathname}`,
    hasClientId: checks.hasClientId,
    response_type: p.get("response_type"),
    redirect_uri: p.get("redirect_uri"),
    scopes: scopeList,
    stateLength: (p.get("state") || "").length,
  };
}

async function exchangeCode(appId, appSecret, code, redirectUri) {
  const basic = Buffer.from(`${appId}:${appSecret}`).toString("base64");
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
  });

  const res = await fetch("https://api.pinterest.com/v5/oauth/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(`Pinterest token exchange failed (${res.status}): ${data.message || data.error || JSON.stringify(data)}`);
  }
  return data;
}

async function main() {
  loadEnvLocal();
  const isCheckOnly = process.argv.slice(2).includes("--check");
  const appId = (process.env.PINTEREST_APP_ID || "").trim();
  const appSecret = (process.env.PINTEREST_APP_SECRET || "").trim();
  const redirectUri = (process.env.PINTEREST_REDIRECT_URI || DEFAULT_REDIRECT).trim();

  if (!appId || !appSecret) {
    console.error("Missing PINTEREST_APP_ID or PINTEREST_APP_SECRET in .env.local!");
    console.error("Add these two lines to .env.local (Pinterest Developers -> My Apps -> App ID / App Secret):");
    console.error("  PINTEREST_APP_ID=your_app_id");
    console.error("  PINTEREST_APP_SECRET=your_app_secret");
    console.error(`And add this Redirect URI in Pinterest app settings: ${redirectUri}`);
    process.exit(1);
  }

  const parsedRedirect = new URL(redirectUri);
  const port = Number(parsedRedirect.port || 3333);
  const state = crypto.randomBytes(12).toString("hex");

  const authUrlString = buildAuthUrl(appId, redirectUri, state);
  const validation = validateAuthUrl(authUrlString, redirectUri);

  if (isCheckOnly) {
    console.log("Pinterest OAuth URL validation OK (credentials redacted):");
    console.log(JSON.stringify({ ...validation, hasClientSecret: Boolean(appSecret) }, null, 2));
    return;
  }

  const server = http.createServer();
  await new Promise((resolve) => server.listen(port, "127.0.0.1", resolve));

  console.log("\n=== Pinterest OAuth Login (with Write Scopes) ===");
  console.log("Scopes:", validation.scopes.join(", "));
  console.log("Redirect URI:", validation.redirect_uri);
  console.log("Response Type:", validation.response_type);
  console.log("Browser khul raha hai — Pinterest par 'Give access' dabao.\n");
  console.log("Agar browser na khule to ye URL manually open karo:\n");
  console.log(authUrlString);
  console.log("");

  const code = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      server.close();
      reject(new Error("Timed out after 5 minutes waiting for Pinterest login."));
    }, 5 * 60 * 1000);

    server.on("request", (req, res) => {
      const reqUrl = new URL(req.url || "/", `http://localhost:${port}`);
      if (reqUrl.pathname !== parsedRedirect.pathname) {
        res.writeHead(404);
        res.end();
        return;
      }
      const err = reqUrl.searchParams.get("error");
      const gotState = reqUrl.searchParams.get("state");
      const authCode = reqUrl.searchParams.get("code");

      if (err) {
        clearTimeout(timer);
        res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<h2>Pinterest Auth Failed</h2><p>${err}</p>`);
        server.close();
        reject(new Error(`Pinterest OAuth error: ${err}`));
        return;
      }
      if (gotState !== state) {
        clearTimeout(timer);
        res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<h2>State mismatch</h2>`);
        server.close();
        reject(new Error("OAuth state mismatch."));
        return;
      }
      if (authCode) {
        clearTimeout(timer);
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<h2>Pinterest Connected with Write Scopes!</h2><p>Is tab ko band karke chat par wapas aa jao.</p>`);
        server.close();
        resolve(authCode);
        return;
      }
      res.writeHead(400);
      res.end("Missing code.");
    });

    openBrowser(authUrlString);
  });

  const tokenData = await exchangeCode(appId, appSecret, code, redirectUri);
  const updates = {
    PINTEREST_ACCESS_TOKEN: tokenData.access_token,
  };
  if (tokenData.refresh_token) {
    updates.PINTEREST_REFRESH_TOKEN = tokenData.refresh_token;
  }
  upsertEnvLocal(updates);

  console.log("Saved new PINTEREST_ACCESS_TOKEN (+ refresh token if provided) to .env.local!");
  console.log("Granted scopes:", tokenData.scope || "(check via API)");
  console.log("Expires in (days):", tokenData.expires_in ? Math.round(tokenData.expires_in / 86400) : "?");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
