import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const ROOT = process.cwd();
const ENV_PATH = path.join(ROOT, ".env.local");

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

async function tg(method, body) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(`Telegram API ${method} failed: ${data.description || res.status}`);
  }
  return data.result;
}

async function tgUploadPhotos(localPaths) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const form = new FormData();
  form.set("chat_id", chatId);

  const media = localPaths.map((fp, i) => {
    const attachName = `photo_${i}`;
    const bytes = fs.readFileSync(fp);
    form.set(attachName, new Blob([bytes], { type: "image/jpeg" }), path.basename(fp));
    return {
      type: "photo",
      media: `attach://${attachName}`,
    };
  });
  form.set("media", JSON.stringify(media));

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMediaGroup`, {
    method: "POST",
    body: form,
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(`Telegram sendMediaGroup failed: ${data.description || res.status}`);
  }
  return data.result;
}

function runScript(scriptName, manifestPath) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [path.join(ROOT, "scripts", "social", scriptName), "--publish", manifestPath],
      { stdio: "inherit" }
    );
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${scriptName} exited with code ${code}`));
    });
  });
}

function truncate(text, max = 900) {
  return text.length > max ? text.slice(0, max - 3) + "..." : text;
}

async function main() {
  loadEnvLocal();
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID in .env.local");
  }

  const args = process.argv.slice(2);
  if (args.includes("--verify")) {
    const me = await tg("getMe", {});
    console.log(`Telegram Bot OK: @${me.username} (${me.first_name})`);
    return;
  }

  const manifestArg = args.find((a) => !a.startsWith("--"));
  if (!manifestArg) {
    console.log("Usage:");
    console.log("  node scripts/social/telegram-approval.mjs --verify");
    console.log("  node scripts/social/telegram-approval.mjs <manifest.json> [--no-wait]");
    process.exit(1);
  }

  const manifestPath = path.resolve(manifestArg);
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const approveId = `approve:${manifest.id}`;
  const rejectId = `reject:${manifest.id}`;

  // Capture latest update offset BEFORE sending prompt so old taps aren't re-read
  const existing = await tg("getUpdates", { limit: 1, timeout: 0 });
  let offset = existing.length > 0 ? existing[existing.length - 1].update_id + 1 : 0;

  const targets = [];
  if (manifest.facebook?.enabled !== false && manifest.facebook) targets.push("Facebook Page (AI Master)");
  if (manifest.instagram?.enabled !== false && manifest.instagram) targets.push("Instagram (@ai_masterblog)");
  if (manifest.pinterest?.enabled !== false && manifest.pinterest) targets.push("Pinterest (@velqor2005 / AI Master Blog)");
  if (manifest.youtube?.enabled !== false && manifest.youtube) targets.push("YouTube Shorts (@aimasterblog)");

  // 1. Send carousel slides / pin preview album (unless --skip-album passed)
  if (!args.includes("--skip-album")) {
    const localSlides = [
      ...(manifest.instagram?.localFiles || []),
      ...(manifest.pinterest?.localFile ? [manifest.pinterest.localFile] : []),
    ]
      .map((f) => path.resolve(ROOT, f))
      .filter((f) => fs.existsSync(f));
    if (localSlides.length > 0) {
      await tgUploadPhotos(localSlides);
    }
  }

  // 2. Send approval card with buttons (plain text to avoid underscore parse errors)
  const previewText = [
    `AI MASTER — Post Approval Request`,
    ``,
    `Blog: ${manifest.title}`,
    `Link: ${manifest.facebook?.link || manifest.url || ""}`,
    `Targets: ${targets.join(" + ")}`,
    ``,
    `Caption Preview:`,
    truncate(manifest.instagram?.caption || manifest.facebook?.caption || manifest.pinterest?.description || "", 1200),
    ``,
    `Approve dabate hi selected platforms par live publish ho jayega.`,
  ].join("\n");

  const sentMsg = await tg("sendMessage", {
    chat_id: TELEGRAM_CHAT_ID,
    text: previewText,
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✅ Approve & Publish", callback_data: approveId },
          { text: "❌ Reject", callback_data: rejectId },
        ],
      ],
    },
  });

  console.log(`Approval preview sent to Telegram! (message_id: ${sentMsg.message_id})`);

  if (args.includes("--no-wait")) {
    return;
  }

  console.log("Waiting for your tap on Telegram (up to 30 min)...");
  const deadline = Date.now() + 30 * 60 * 1000;

  while (Date.now() < deadline) {
    let updates = [];
    try {
      updates = await tg("getUpdates", {
        offset,
        timeout: 25,
        allowed_updates: ["callback_query"],
      });
    } catch (pollErr) {
      console.warn(`Transient Telegram poll error (retrying): ${pollErr.message}`);
      await new Promise((r) => setTimeout(r, 2000));
      continue;
    }

    for (const upd of updates) {
      offset = upd.update_id + 1;
      const cq = upd.callback_query;
      if (!cq) continue;

      // Only accept taps from the configured owner chat/user
      if (String(cq.from?.id) !== String(TELEGRAM_CHAT_ID)) {
        await tg("answerCallbackQuery", {
          callback_query_id: cq.id,
          text: "Unauthorized user.",
          show_alert: true,
        });
        continue;
      }

      if (cq.data === rejectId) {
        await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Post cancelled ❌" });
        await tg("editMessageReplyMarkup", {
          chat_id: TELEGRAM_CHAT_ID,
          message_id: sentMsg.message_id,
          reply_markup: { inline_keyboard: [] },
        });
        await tg("sendMessage", {
          chat_id: TELEGRAM_CHAT_ID,
          text: `❌ Rejected: ${manifest.title} — kuch publish nahi kiya gaya.`,
        });
        console.log("REJECTED by owner on Telegram.");
        return;
      }

      if (cq.data === approveId) {
        await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Approved! Publishing now..." });
        await tg("editMessageReplyMarkup", {
          chat_id: TELEGRAM_CHAT_ID,
          message_id: sentMsg.message_id,
          reply_markup: { inline_keyboard: [] },
        });
        await tg("sendMessage", {
          chat_id: TELEGRAM_CHAT_ID,
          text: `⏳ Approved! Publishing "${manifest.title}" to: ${targets.join(" + ")}...`,
        });

        try {
          const done = [];
          if ((manifest.facebook && manifest.facebook.enabled !== false) || (manifest.instagram && manifest.instagram.enabled !== false)) {
            await runScript("meta-publisher.mjs", manifestPath);
            if (manifest.facebook && manifest.facebook.enabled !== false) done.push("Facebook");
            if (manifest.instagram && manifest.instagram.enabled !== false) done.push("Instagram");
          }
          if (manifest.pinterest && manifest.pinterest.enabled !== false) {
            await runScript("pinterest-publisher.mjs", manifestPath);
            done.push("Pinterest");
          }
          if (manifest.youtube && manifest.youtube.enabled !== false) {
            await runScript("youtube-publisher.mjs", manifestPath);
            done.push("YouTube Shorts");
          }
          await tg("sendMessage", {
            chat_id: TELEGRAM_CHAT_ID,
            text: `✅ Published successfully on: ${done.join(" + ")}!\n${manifest.facebook?.link || manifest.url || ""}`,
          });
          console.log("APPROVED & PUBLISHED!");
        } catch (err) {
          await tg("sendMessage", {
            chat_id: TELEGRAM_CHAT_ID,
            text: `⚠️ Publish error: ${err.message}`,
          });
          throw err;
        }
        return;
      }
    }
  }

  console.log("Timed out waiting for Telegram approval.");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
