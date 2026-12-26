import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const SLUG = "december-2026-ai-models-comparison";
const OUT_DIR = path.join(ROOT, "public", "social", SLUG, "short-frames");
const COVER_PATH = path.join(ROOT, "public", "blogs", "december-2026-ai-models.jpg");
const LOGO_PATH = path.join(ROOT, "public", "logo.svg");

fs.mkdirSync(OUT_DIR, { recursive: true });

const W = 1080;
const H = 1920;

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function headerSvg(stepLabel) {
  return `
    <rect x="0" y="0" width="${W}" height="12" fill="url(#topBar)"/>
    <text x="162" y="138" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#ffffff" letter-spacing="2">AI MASTER</text>
    <text x="162" y="168" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#94a3b8" letter-spacing="1.2">AIMASTERBLOG.IN</text>
    <rect x="${W - 220}" y="102" width="144" height="52" rx="26" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.6)" stroke-width="2"/>
    <text x="${W - 148}" y="137" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c">${esc(stepLabel)}</text>
  `;
}

function footerSvg(progressPct, caption) {
  const barW = W - 152;
  const fillW = Math.round((barW * progressPct) / 100);
  return `
    <!-- Safe zone above YouTube Shorts UI (~260px from bottom) -->
    <rect x="76" y="1596" width="${barW}" height="10" rx="5" fill="rgba(255,255,255,0.14)"/>
    <rect x="76" y="1596" width="${fillW}" height="10" rx="5" fill="url(#topBar)"/>
    <text x="76" y="1652" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#fb923c">${esc(caption)}</text>
    <text x="${W - 76}" y="1652" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#94a3b8">@aimasterblog</text>
  `;
}

function defsSvg(accent = "#f97316", accent2 = "#ef4444") {
  return `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#05070f"/>
        <stop offset="50%" stop-color="#0b1022"/>
        <stop offset="100%" stop-color="#140c0a"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="28%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.30"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glowLow" cx="85%" cy="76%" r="42%">
        <stop offset="0%" stop-color="${accent2}" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="${accent2}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="topBar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${accent}"/>
        <stop offset="100%" stop-color="${accent2}"/>
      </linearGradient>
    </defs>
  `;
}

function cardSvg({ x = 76, y, w = W - 152, h = 152, color = "#f97316", label, value, sub }) {
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="rgba(255,255,255,0.055)" stroke="${color}" stroke-opacity="0.45" stroke-width="2.5"/>
    <rect x="${x}" y="${y}" width="12" height="${h}" rx="6" fill="${color}"/>
    <text x="${x + 42}" y="${y + 46}" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="${color}" letter-spacing="1.4">${esc(label)}</text>
    <text x="${x + 42}" y="${y + 98}" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="800" fill="#ffffff">${esc(value)}</text>
    ${sub ? `<text x="${x + 42}" y="${y + 132}" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="400" fill="#cbd5e1">${esc(sub)}</text>` : ""}
  `;
}

async function renderFrame(fileName, svgMarkup, useCoverBg = false) {
  const logoBuf = await sharp(LOGO_PATH).resize(72, 72).png().toBuffer();
  let base;
  if (useCoverBg) {
    base = sharp(COVER_PATH)
      .resize(W, H, { fit: "cover", position: "center" })
      .modulate({ brightness: 0.42, saturation: 1.15 });
  } else {
    base = sharp({
      create: { width: W, height: H, channels: 4, background: { r: 5, g: 7, b: 15, alpha: 1 } },
    });
  }

  const outPath = path.join(OUT_DIR, fileName);
  await base
    .composite([
      { input: Buffer.from(svgMarkup), top: 0, left: 0 },
      { input: logoBuf, top: 96, left: 76 },
    ])
    .png()
    .toFile(outPath);
  console.log(`Generated ${fileName}`);
  return outPath;
}

async function main() {
  // SCENE 1: HOOK (0-6s)
  const s1 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${defsSvg("#f97316", "#ef4444")}
    <rect width="${W}" height="${H}" fill="#05070f" fill-opacity="0.62"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    ${headerSvg("1 / 5")}

    <rect x="76" y="340" width="470" height="58" rx="29" fill="rgba(249,115,22,0.2)" stroke="#fb923c" stroke-width="2"/>
    <text x="311" y="378" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="800" fill="#fb923c" letter-spacing="2">BREAKING · DEC 2026</text>

    <text x="76" y="510" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#ffffff">SIRF 10 DIN</text>
    <text x="76" y="616" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#fb923c">3 BADE AI</text>
    <text x="76" y="722" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#ffffff">MODELS!</text>

    <text x="76" y="810" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="500" fill="#e2e8f0">Kaunsa best hai? 45 sec me samjho.</text>

    ${cardSvg({ y: 900, h: 132, color: "#10b981", label: "OPENAI · DEC 11", value: "GPT-6.3 Astra", sub: "" })}
    ${cardSvg({ y: 1064, h: 132, color: "#f97316", label: "ANTHROPIC · DEC 21", value: "Claude Opus 5.6", sub: "" })}
    ${cardSvg({ y: 1228, h: 132, color: "#3b82f6", label: "GOOGLE · DEC 18", value: "Gemini Helium + Live", sub: "" })}

    <rect x="76" y="1420" width="928" height="96" rx="48" fill="url(#topBar)"/>
    <text x="540" y="1480" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900" fill="#ffffff" letter-spacing="1">FULL HINGLISH COMPARISON →</text>

    ${footerSvg(20, "Subscribe for daily AI guides")}
  </svg>`;

  // SCENE 2: GPT-6.3 ASTRA
  const s2 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${defsSvg("#10b981", "#06b6d4")}
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <rect width="${W}" height="${H}" fill="url(#glowLow)"/>
    ${headerSvg("2 / 5")}

    <rect x="76" y="300" width="380" height="54" rx="27" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/>
    <text x="266" y="336" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#34d399" letter-spacing="2">MODEL 01 · OPENAI</text>

    <text x="76" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#ffffff">GPT-6.3</text>
    <text x="76" y="572" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#34d399">ASTRA</text>
    <text x="76" y="642" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="500" fill="#cbd5e1">Released: 11 December 2026</text>

    ${cardSvg({ y: 720, h: 158, color: "#10b981", label: "CONTEXT WINDOW", value: "1M+ Tokens", sub: "Badi PDFs, codebases & long research" })}
    ${cardSvg({ y: 908, h: 158, color: "#06b6d4", label: "SUPERPOWER", value: "Native Audio + Video", sub: "Direct video & voice reasoning bina extra step" })}
    ${cardSvg({ y: 1096, h: 158, color: "#f59e0b", label: "API PRICING", value: "$8 Input / $40 Output", sub: "Per 1M tokens — premium flagship pricing" })}

    <rect x="76" y="1310" width="928" height="190" rx="28" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2.5"/>
    <text x="120" y="1376" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#34d399" letter-spacing="1.5">BEST FOR</text>
    <text x="120" y="1442" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="800" fill="#ffffff">Heavy Video, Audio &amp; Deep Research</text>

    ${footerSvg(40, "Next: Claude Opus 5.6 →")}
  </svg>`;

  // SCENE 3: CLAUDE OPUS 5.6
  const s3 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${defsSvg("#f97316", "#f59e0b")}
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <rect width="${W}" height="${H}" fill="url(#glowLow)"/>
    ${headerSvg("3 / 5")}

    <rect x="76" y="300" width="440" height="54" rx="27" fill="rgba(249,115,22,0.18)" stroke="#f97316" stroke-width="2"/>
    <text x="296" y="336" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c" letter-spacing="2">MODEL 02 · ANTHROPIC</text>

    <text x="76" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#ffffff">CLAUDE</text>
    <text x="76" y="572" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#fb923c">OPUS 5.6</text>
    <text x="76" y="642" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="500" fill="#cbd5e1">Released: 21 December 2026</text>

    ${cardSvg({ y: 720, h: 158, color: "#f97316", label: "CODING BEAST", value: "Autonomous Multi-Hour", sub: "End-to-end apps, refactors & bug fixing" })}
    ${cardSvg({ y: 908, h: 158, color: "#fbbf24", label: "NEW ABILITY", value: "3D Spatial Thinking", sub: "Better architecture, layouts & UI logic" })}
    ${cardSvg({ y: 1096, h: 158, color: "#22c55e", label: "HALF PRICE vs GPT", value: "$4 Input / $20 Output", sub: "50% sasta — developers ka top pick!" })}

    <rect x="76" y="1310" width="928" height="190" rx="28" fill="rgba(249,115,22,0.12)" stroke="#f97316" stroke-width="2.5"/>
    <text x="120" y="1376" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#fb923c" letter-spacing="1.5">BEST FOR</text>
    <text x="120" y="1442" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="800" fill="#ffffff">Developers, Coding &amp; Freelance Devs</text>

    ${footerSvg(60, "Next: Google Gemini Helium →")}
  </svg>`;

  // SCENE 4: GEMINI HELIUM & LIVE
  const s4 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${defsSvg("#3b82f6", "#8b5cf6")}
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <rect width="${W}" height="${H}" fill="url(#glowLow)"/>
    ${headerSvg("4 / 5")}

    <rect x="76" y="300" width="400" height="54" rx="27" fill="rgba(59,130,246,0.18)" stroke="#3b82f6" stroke-width="2"/>
    <text x="276" y="336" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#60a5fa" letter-spacing="2">MODEL 03 · GOOGLE</text>

    <text x="76" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#ffffff">GEMINI</text>
    <text x="76" y="572" font-family="Segoe UI, Arial, sans-serif" font-size="96" font-weight="900" fill="#60a5fa">HELIUM</text>
    <text x="76" y="642" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="500" fill="#cbd5e1">Released: 18 December 2026</text>

    ${cardSvg({ y: 720, h: 158, color: "#3b82f6", label: "SPEED + COST", value: "Fast & Budget Friendly", sub: "Daily parallel AI agents ke liye best" })}
    ${cardSvg({ y: 908, h: 158, color: "#a78bfa", label: "BONUS LAUNCH", value: "Gemini 4 Live Translate", sub: "70+ languages real-time voice translation" })}
    ${cardSvg({ y: 1096, h: 158, color: "#22c55e", label: "FOR INDIA", value: "Hindi ↔ English <2s", sub: "Calls, travel & client meetings instant!" })}

    <rect x="76" y="1310" width="928" height="190" rx="28" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="2.5"/>
    <text x="120" y="1376" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#60a5fa" letter-spacing="1.5">BEST FOR</text>
    <text x="120" y="1442" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="800" fill="#ffffff">Budget Agents &amp; Hindi Voice AI</text>

    ${footerSvg(80, "Next: Final Verdict →")}
  </svg>`;

  // SCENE 5: VERDICT & CTA
  const s5 = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${defsSvg("#f97316", "#ec4899")}
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <rect width="${W}" height="${H}" fill="url(#glowLow)"/>
    ${headerSvg("5 / 5")}

    <rect x="76" y="300" width="360" height="54" rx="27" fill="rgba(249,115,22,0.18)" stroke="#f97316" stroke-width="2"/>
    <text x="256" y="336" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c" letter-spacing="2">FINAL VERDICT</text>

    <text x="76" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#ffffff">KAUNSA CHOOSE</text>
    <text x="76" y="564" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#fb923c">KAREIN?</text>

    ${cardSvg({ y: 650, h: 156, color: "#f97316", label: "CODING & APPS", value: "Claude Opus 5.6", sub: "Best coding accuracy at half price ($4/$20)" })}
    ${cardSvg({ y: 836, h: 156, color: "#10b981", label: "AUDIO + VIDEO", value: "GPT-6.3 Astra", sub: "Top native multimodal & 1M+ reasoning" })}
    ${cardSvg({ y: 1022, h: 156, color: "#3b82f6", label: "BUDGET & HINDI", value: "Gemini Helium + Live", sub: "Fast AI agents & <2s Hindi translation" })}

    <rect x="76" y="1248" width="928" height="256" rx="34" fill="url(#topBar)"/>
    <text x="540" y="1334" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="800" fill="#fff7ed" letter-spacing="1.5">FULL HINGLISH BREAKDOWN</text>
    <text x="540" y="1404" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="50" font-weight="900" fill="#ffffff">aimasterblog.in</text>
    <text x="540" y="1464" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#fff7ed">Subscribe karo @aimasterblog!</text>

    ${footerSvg(100, "Like · Save · Share")}
  </svg>`;

  await renderFrame("scene-1.png", s1, true);
  await renderFrame("scene-2.png", s2, false);
  await renderFrame("scene-3.png", s3, false);
  await renderFrame("scene-4.png", s4, false);
  await renderFrame("scene-5.png", s5, false);

  console.log(`\nAll 5 vertical 1080x1920 frames ready in: ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
