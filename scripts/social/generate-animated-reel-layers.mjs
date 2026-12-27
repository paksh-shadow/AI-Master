import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const SLUG = "india-ai-agents-reality-2027";
const SRC_COVER = path.join(ROOT, "public", "blogs", `${SLUG}.jpg`);
const LOGO_PATH = path.join(ROOT, "public", "logo.svg");
const LAYERS = path.join(ROOT, "public", "social", SLUG, "reel-layers");
fs.mkdirSync(LAYERS, { recursive: true });

const W = 1080;
const H = 1920;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function saveTransparent(fileName, svgBody, width = W, height = H) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${svgBody}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(LAYERS, fileName));
}

function cardSvg(w, h, color, label, title, sub = "") {
  return `
  <rect x="0" y="0" width="${w}" height="${h}" rx="28" fill="rgba(10,16,32,0.86)" stroke="${color}" stroke-opacity="0.72" stroke-width="3"/>
  <rect x="0" y="0" width="14" height="${h}" rx="7" fill="${color}"/>
  <text x="42" y="48" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="${color}" letter-spacing="1.4">${esc(label)}</text>
  <text x="42" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#ffffff">${esc(title)}</text>
  ${sub ? `<text x="42" y="140" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="400" fill="#cbd5e1">${esc(sub)}</text>` : ""}`;
}

async function main() {
  // Background image for kinetic motion (slightly oversized 1200x2133 for smooth zoom/pan)
  await sharp(SRC_COVER)
    .resize(1200, 2133, { fit: "cover", position: "center" })
    .modulate({ brightness: 0.36, saturation: 1.25 })
    .png()
    .toFile(path.join(LAYERS, "bg.png"));

  // Persistent header bar with Eclipse logo
  const logoBuf = await sharp(LOGO_PATH).resize(74, 74).png().toBuffer();
  const headerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="190">
    <defs><linearGradient id="hbar" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs>
    <rect x="0" y="0" width="${W}" height="12" fill="url(#hbar)"/>
    <text x="164" y="114" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900" fill="#fff" letter-spacing="2">AI MASTER</text>
    <text x="164" y="144" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#94a3b8" letter-spacing="1.2">AIMASTERBLOG.IN · DEC 2026</text>
  </svg>`;
  await sharp(Buffer.from(headerSvg))
    .composite([{ input: logoBuf, top: 72, left: 72 }])
    .png()
    .toFile(path.join(LAYERS, "header.png"));

  // Subtle footer label
  await saveTransparent(
    "footer.png",
    `<text x="72" y="44" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="700" fill="#fb923c">Save &amp; Follow @ai_masterblog</text>
     <text x="1008" y="44" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#cbd5e1">aimasterblog.in</text>`,
    W,
    80
  );

  // Scene 1 layers
  await saveTransparent(
    "s1-title.png",
    `<rect x="0" y="0" width="440" height="54" rx="27" fill="rgba(249,115,22,0.22)" stroke="#fb923c" stroke-width="2.5"/>
     <text x="220" y="36" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c" letter-spacing="2">PWC INDIA · DEC 2026</text>
     <text x="0" y="164" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#ffffff">INDIA ME AI</text>
     <text x="0" y="266" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#fb923c">KA SACH!</text>`,
    936,
    300
  );
  await saveTransparent("s1-c1.png", cardSvg(936, 174, "#34d399", "AI ADOPTION", "86% Scaling AI", "76% companies seeing measurable returns"), 936, 174);
  await saveTransparent("s1-c2.png", cardSvg(936, 174, "#f97316", "THE BIG 2027 GAP", "Only 23% AI Agents Live", "Production agents banane walon ki heavy demand!"), 936, 174);

  // Scene 2 layers
  await saveTransparent(
    "s2-title.png",
    `<rect x="0" y="0" width="420" height="54" rx="27" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="2.5"/>
     <text x="210" y="36" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#22d3ee" letter-spacing="2">LIVE ROLLOUTS</text>
     <text x="0" y="164" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#ffffff">BADE BRANDS</text>
     <text x="0" y="264" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#22d3ee">ALREADY LIVE</text>`,
    936,
    300
  );
  await saveTransparent("s2-c1.png", cardSvg(936, 168, "#f97316", "COGNIZANT · DEC 21", "Agentic Finance Suite", "Oracle Cloud + OpenAI + strict controls"), 936, 168);
  await saveTransparent("s2-c2.png", cardSvg(936, 168, "#22d3ee", "TCS · DEC 24", "Agent Orchestration", "Gartner Hype Cycle Manufacturing 2026"), 936, 168);
  await saveTransparent("s2-c3.png", cardSvg(936, 168, "#34d399", "INDIAMART · BFSI", "1,00,000 Calls / Day", "IM VANI voice agent ~95% automated"), 936, 168);

  // Scene 3 layers
  await saveTransparent(
    "s3-title.png",
    `<rect x="0" y="0" width="380" height="54" rx="27" fill="rgba(167,139,250,0.22)" stroke="#a78bfa" stroke-width="2.5"/>
     <text x="190" y="36" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#c4b5fd" letter-spacing="2">ASLI FARAK</text>
     <text x="0" y="164" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#ffffff">CHATBOT VS</text>
     <text x="0" y="264" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#fb923c">AI AGENT</text>`,
    936,
    300
  );
  await saveTransparent("s3-c1.png", cardSvg(936, 174, "#94a3b8", "NORMAL CHATBOT", "Sawal → Text Jawab", "Bas reply deta hai — kaam aapko khud karna padta hai"), 936, 174);
  await saveTransparent("s3-c2.png", cardSvg(936, 174, "#f97316", "REAL AI AGENT", "Trigger → Draft → Approve", "Human check ke baad auto-execute &amp; report!"), 936, 174);
  await saveTransparent("s3-c3.png", cardSvg(936, 174, "#34d399", "WHY IT WINS", "Safe Human-in-the-Loop", "2027 me yahi skill sabse zyada pay karegi"), 936, 174);

  // Scene 4 layers
  await saveTransparent(
    "s4-title.png",
    `<rect x="0" y="0" width="380" height="54" rx="27" fill="rgba(249,115,22,0.22)" stroke="#fb923c" stroke-width="2.5"/>
     <text x="190" y="36" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c" letter-spacing="2">2027 ACTION PLAN</text>
     <text x="0" y="164" font-family="Segoe UI, Arial, sans-serif" font-size="90" font-weight="900" fill="#ffffff">AI WORKFLOW</text>
     <text x="0" y="262" font-family="Segoe UI, Arial, sans-serif" font-size="90" font-weight="900" fill="#fb923c">SEEKH LO!</text>`,
    936,
    300
  );
  await saveTransparent("s4-c1.png", cardSvg(936, 174, "#22d3ee", "FULL HINGLISH GUIDE", "aimasterblog.in", "86% vs 23% data + 4-step career roadmap"), 936, 174);
  await saveTransparent(
    "s4-cta.png",
    `<defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>
     <rect x="0" y="0" width="936" height="236" rx="34" fill="url(#cb)"/>
     <text x="468" y="78" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#fff7ed" letter-spacing="1.6">1,000 AI PROMPTS PLAYBOOK</text>
     <text x="468" y="148" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="900" fill="#ffffff">aimasterblog.in/prompts</text>
     <text x="468" y="198" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="700" fill="#fff7ed">93 Pages · 10 Chapters · Sirf ₹199</text>`,
    936,
    236
  );

  console.log("All animated Reel PNG layers ready!");
}

main().catch((e) => { console.error(e); process.exit(1); });
