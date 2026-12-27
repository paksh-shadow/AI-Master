import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const SLUG = "india-ai-agents-reality-2027";
const LOGO_PATH = path.join(ROOT, "public", "logo.svg");
const LAYERS = path.join(ROOT, "public", "social", SLUG, "boy-reel-layers");
fs.mkdirSync(LAYERS, { recursive: true });

const W = 1080;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function saveSvg(fileName, width, height, svgBody) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${svgBody}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(LAYERS, fileName));
}

function card(w, h, color, label, title, sub = "") {
  return `
  <rect x="0" y="0" width="${w}" height="${h}" rx="28" fill="rgba(7,12,26,0.92)" stroke="${color}" stroke-opacity="0.82" stroke-width="3"/>
  <rect x="0" y="0" width="14" height="${h}" rx="7" fill="${color}"/>
  <text x="40" y="46" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="${color}" letter-spacing="1.4">${esc(label)}</text>
  <text x="40" y="98" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#ffffff">${esc(title)}</text>
  ${sub ? `<text x="40" y="135" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="500" fill="#cbd5e1">${esc(sub)}</text>` : ""}`;
}

function captionPill(text, accent = "#fb923c") {
  const w = 960;
  const h = 112;
  return `
  <rect x="0" y="0" width="${w}" height="${h}" rx="24" fill="rgba(5,7,15,0.88)" stroke="${accent}" stroke-opacity="0.7" stroke-width="2.5"/>
  <text x="${w / 2}" y="66" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="31" font-weight="800" fill="#ffffff">${esc(text)}</text>`;
}

async function main() {
  // Header with Eclipse logo
  const logoBuf = await sharp(LOGO_PATH).resize(64, 64).png().toBuffer();
  const hSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="150">
    <defs><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs>
    <rect x="0" y="0" width="${W}" height="10" fill="url(#hb)"/>
    <text x="148" y="94" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="900" fill="#ffffff" letter-spacing="1.8">AI MASTER</text>
    <text x="148" y="120" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#94a3b8" letter-spacing="1">AIMASTERBLOG.IN</text>
    <rect x="768" y="64" width="248" height="44" rx="22" fill="rgba(249,115,22,0.18)" stroke="#fb923c" stroke-width="2"/>
    <text x="892" y="93" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="800" fill="#fb923c" letter-spacing="1.2">DEC 2026 UPDATE</text>
  </svg>`;
  await sharp(Buffer.from(hSvg)).composite([{ input: logoBuf, top: 56, left: 68 }]).png().toFile(path.join(LAYERS, "header.png"));

  // Upper floating card slots (strictly y=170..710, leaving boy's full face/head clean below y=760!)
  await saveSvg("top-1a.png", 944, 166, card(944, 166, "#34d399", "PWC INDIA · 2026 INDEX", "86% Scaling AI", "76% companies already seeing real returns"));
  await saveSvg("top-1b.png", 944, 166, card(944, 166, "#f97316", "THE BIG 2027 GAP", "Only 23% AI Agents Live!", "Massive demand for AI workflow builders"));

  await saveSvg("top-2a.png", 944, 162, card(944, 162, "#f97316", "COGNIZANT · DEC 21", "Agentic Finance Suite", "Oracle Cloud + OpenAI + strict controls"));
  await saveSvg("top-2b.png", 944, 162, card(944, 162, "#22d3ee", "TCS · INDIAMART LIVE", "1,00,000 Calls / Day", "IM VANI voice agent ~95% automated"));

  await saveSvg("top-3a.png", 944, 162, card(944, 162, "#94a3b8", "NORMAL CHATBOT", "Question → Text Reply", "Sirf jawab deta hai — kaam khud karna padta"));
  await saveSvg("top-3b.png", 944, 162, card(944, 162, "#f97316", "REAL AI AGENT", "Trigger → Draft → Approve", "Human check ke baad auto-execute &amp; report!"));

  await saveSvg(
    "top-4a.png",
    944,
    210,
    `<defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>
     <rect x="0" y="0" width="944" height="210" rx="32" fill="url(#cb)"/>
     <text x="472" y="68" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="800" fill="#fff7ed" letter-spacing="1.6">READ THE FULL 2027 GUIDE</text>
     <text x="472" y="132" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="900" fill="#ffffff">aimasterblog.in</text>
     <text x="472" y="178" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="700" fill="#fff7ed">Follow @ai_masterblog for daily AI updates!</text>`
  );
  await saveSvg("top-4b.png", 944, 136, card(944, 136, "#22d3ee", "BONUS · 1,000 AI PROMPTS PDF", "aimasterblog.in/prompts — Sirf ₹199", ""));

  // Clean subtitles for each scene (y=1600, safely above IG/FB Reels UI!)
  await saveSvg("sub-1.png", 960, 112, captionPill("86% use AI — only 23% have Agents live!", "#f97316"));
  await saveSvg("sub-2.png", 960, 112, captionPill("Cognizant, TCS & IndiaMART are LIVE now!", "#22d3ee"));
  await saveSvg("sub-3.png", 960, 112, captionPill("Chatbot replies. AI Agents EXECUTE!", "#a78bfa"));
  await saveSvg("sub-4.png", 960, 112, captionPill("Full guide: aimasterblog.in · Follow us!", "#fb923c"));

  console.log("All talking-boy overlay layers ready!");
}

main().catch((e) => { console.error(e); process.exit(1); });
