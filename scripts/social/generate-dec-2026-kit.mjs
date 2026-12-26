import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const SLUG = "december-2026-ai-models-comparison";
const OUT_DIR = path.join(ROOT, "public", "social", SLUG);
const COVER_PATH = path.join(ROOT, "public", "blogs", "december-2026-ai-models.jpg");

fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slideSvg({ width, height, badge, stepText, titleLines, subtitle, bullets = [], footerLeft, footerRight, accent = "#f97316", accent2 = "#ef4444" }) {
  const isPin = height > 1400;
  const titleSize = isPin ? 66 : 62;
  const titleStartY = isPin ? 380 : 340;
  const lineGap = titleSize * 1.18;

  const titleMarkup = titleLines
    .map(
      (line, i) =>
        `<text x="76" y="${titleStartY + i * lineGap}" font-family="Segoe UI, Arial, sans-serif" font-size="${titleSize}" font-weight="800" fill="${line.accent ? "#fb923c" : "#ffffff"}">${esc(line.text)}</text>`
    )
    .join("\n");

  const afterTitleY = titleStartY + titleLines.length * lineGap + 30;

  const subtitleMarkup = subtitle
    ? subtitle
        .map(
          (line, i) =>
            `<text x="76" y="${afterTitleY + i * 44}" font-family="Segoe UI, Arial, sans-serif" font-size="31" font-weight="400" fill="#cbd5e1">${esc(line)}</text>`
        )
        .join("\n")
    : "";

  const bulletStartY = afterTitleY + (subtitle ? subtitle.length * 44 + 44 : 26);

  const bulletMarkup = bullets
    .map((b, i) => {
      const y = bulletStartY + i * 140;
      return `
      <rect x="76" y="${y}" width="${width - 152}" height="114" rx="20" fill="rgba(255,255,255,0.05)" stroke="rgba(249,115,22,0.32)" stroke-width="2"/>
      <rect x="76" y="${y}" width="8" height="114" rx="4" fill="${b.color || accent}"/>
      <text x="112" y="${y + 46}" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="800" fill="${b.color || "#fb923c"}">${esc(b.title)}</text>
      <text x="112" y="${y + 84}" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="400" fill="#e2e8f0">${esc(b.desc)}</text>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#05070f"/>
        <stop offset="55%" stop-color="#0b1020"/>
        <stop offset="100%" stop-color="#130b08"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="18%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${accent}"/>
        <stop offset="100%" stop-color="${accent2}"/>
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <rect width="${width}" height="${height}" fill="url(#glow)"/>
    <rect x="0" y="0" width="${width}" height="10" fill="url(#bar)"/>

    <!-- Top Brand Row -->
    <rect x="76" y="64" width="46" height="46" rx="12" fill="url(#bar)"/>
    <text x="99" y="96" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#fff">A</text>
    <text x="138" y="97" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#ffffff" letter-spacing="1">AI MASTER</text>

    ${
      stepText
        ? `<rect x="${width - 178}" y="66" width="102" height="42" rx="21" fill="rgba(249,115,22,0.18)" stroke="rgba(249,115,22,0.55)" stroke-width="1.5"/>
           <text x="${width - 127}" y="95" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#fb923c">${esc(stepText)}</text>`
        : ""
    }

    <!-- Category Badge -->
    <rect x="76" y="168" width="${Math.max(220, badge.length * 16 + 46)}" height="48" rx="24" fill="rgba(249,115,22,0.16)" stroke="rgba(249,115,22,0.5)" stroke-width="1.5"/>
    <text x="102" y="200" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#fb923c" letter-spacing="1.5">${esc(badge)}</text>

    ${titleMarkup}
    ${subtitleMarkup}
    ${bulletMarkup}

    <!-- Footer Line -->
    <line x1="76" y1="${height - 118}" x2="${width - 76}" y2="${height - 118}" stroke="rgba(249,115,22,0.35)" stroke-width="2"/>
    <text x="76" y="${height - 68}" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#fb923c">${esc(footerLeft)}</text>
    <text x="${width - 76}" y="${height - 68}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#94a3b8">${esc(footerRight)}</text>
  </svg>`;
}

async function createCoverSlide(outFile, width, height, badge, stepText, titleLines, subtitleLines, footerRight) {
  const baseBg = await sharp(COVER_PATH)
    .resize(width, height, { fit: "cover", position: "center" })
    .modulate({ brightness: 0.58 })
    .toBuffer();

  const overlay = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#05070f" stop-opacity="0.88"/>
          <stop offset="45%" stop-color="#05070f" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#05070f" stop-opacity="0.96"/>
        </linearGradient>
        <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#ef4444"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#shade)"/>
      <rect x="0" y="0" width="${width}" height="10" fill="url(#bar)"/>

      <rect x="72" y="62" width="46" height="46" rx="12" fill="url(#bar)"/>
      <text x="95" y="94" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#fff">A</text>
      <text x="134" y="95" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#ffffff" letter-spacing="1">AI MASTER</text>
      ${
        stepText
          ? `<rect x="${width - 174}" y="64" width="102" height="42" rx="21" fill="rgba(249,115,22,0.22)" stroke="rgba(249,115,22,0.7)" stroke-width="1.5"/>
             <text x="${width - 123}" y="93" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#fb923c">${esc(stepText)}</text>`
          : ""
      }

      <rect x="72" y="${height - 525}" width="${Math.max(240, badge.length * 16 + 44)}" height="46" rx="23" fill="rgba(249,115,22,0.2)" stroke="#f97316" stroke-width="1.5"/>
      <text x="96" y="${height - 494}" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="700" fill="#fb923c" letter-spacing="1.5">${esc(badge)}</text>

      ${titleLines
        .map(
          (l, i) =>
            `<text x="72" y="${height - 405 + i * 74}" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="800" fill="${l.accent ? "#fb923c" : "#ffffff"}">${esc(l.text)}</text>`
        )
        .join("\n")}

      ${subtitleLines
        .map(
          (s, i) =>
            `<text x="72" y="${height - 190 + i * 40}" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="500" fill="#e2e8f0">${esc(s)}</text>`
        )
        .join("\n")}

      <line x1="72" y1="${height - 110}" x2="${width - 72}" y2="${height - 110}" stroke="rgba(249,115,22,0.45)" stroke-width="2"/>
      <text x="72" y="${height - 62}" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#fb923c">aimasterblog.in</text>
      <text x="${width - 72}" y="${height - 62}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#ffffff">${esc(footerRight)}</text>
    </svg>`
  );

  await sharp(baseBg)
    .composite([{ input: overlay }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outFile);
}

async function createInfoSlide(outFile, cfg) {
  const svg = Buffer.from(slideSvg(cfg));
  await sharp(svg).jpeg({ quality: 88, mozjpeg: true }).toFile(outFile);
}

async function main() {
  // Slide 1: Cover (1080x1350 - IG 4:5 Portrait)
  await createCoverSlide(
    path.join(OUT_DIR, "slide-1.jpg"),
    1080,
    1350,
    "DEC 2026 AI UPDATE",
    "1 / 4",
    [
      { text: "GPT-6.3 Astra vs", accent: false },
      { text: "Claude Opus 5.6 vs", accent: true },
      { text: "Gemini Helium", accent: false },
    ],
    ["Sirf 10 din me 3 bade AI models launch!", "Kaunsa model aapke liye BEST hai?"],
    "Swipe →"
  );

  // Slide 2: Side-by-side comparison
  await createInfoSlide(path.join(OUT_DIR, "slide-2.jpg"), {
    width: 1080,
    height: 1350,
    badge: "QUICK COMPARISON",
    stepText: "2 / 4",
    titleLines: [
      { text: "Teeno Models Ki", accent: false },
      { text: "Asli Strength", accent: true },
    ],
    subtitle: ["Har model ek alag kaam me champion hai:"],
    bullets: [
      {
        color: "#10b981",
        title: "OpenAI — GPT-6.3 Astra (Dec 11)",
        desc: "1.05M context, native audio/video & deep reasoning.",
      },
      {
        color: "#f97316",
        title: "Anthropic — Claude Opus 5.6 (Dec 21)",
        desc: "Best long-horizon coding & 3D spatial reasoning.",
      },
      {
        color: "#38bdf8",
        title: "Google — Gemini Helium (Dec 18)",
        desc: "Fastest & budget-friendly for parallel AI agents.",
      },
    ],
    footerLeft: "aimasterblog.in",
    footerRight: "Swipe →",
  });

  // Slide 3: Pricing + India Update
  await createInfoSlide(path.join(OUT_DIR, "slide-3.jpg"), {
    width: 1080,
    height: 1350,
    badge: "PRICING & INDIA",
    stepText: "3 / 4",
    titleLines: [
      { text: "API Pricing Aur", accent: false },
      { text: "India Updates", accent: true },
    ],
    subtitle: ["Per million tokens (input / output approx):"],
    bullets: [
      {
        color: "#10b981",
        title: "GPT-6.3 Astra: ~$8 / $40",
        desc: "Premium tier for heavy end-to-end tasks.",
      },
      {
        color: "#f97316",
        title: "Claude Opus 5.6: $4 / $20",
        desc: "Cache reads sirf $0.20 — devs ke liye value!",
      },
      {
        color: "#38bdf8",
        title: "Gemini 4 Live Translate (India)",
        desc: "70+ languages & <2s Hindi-English live translation!",
      },
    ],
    footerLeft: "aimasterblog.in",
    footerRight: "Swipe →",
  });

  // Slide 4: Verdict + CTA
  await createInfoSlide(path.join(OUT_DIR, "slide-4.jpg"), {
    width: 1080,
    height: 1350,
    badge: "FINAL VERDICT",
    stepText: "4 / 4",
    titleLines: [
      { text: "Aapko Kaunsa", accent: false },
      { text: "Choose Karna Hai?", accent: true },
    ],
    subtitle: ["Apne workflow ke hisaab se pick karo:"],
    bullets: [
      {
        color: "#f97316",
        title: "Coding & Micro-SaaS → Opus 5.6",
        desc: "Bade repo refactor & autonomous debugging.",
      },
      {
        color: "#10b981",
        title: "Video/Audio & Strategy → GPT-6.3",
        desc: "All-in-one deep reasoning powerhouse.",
      },
      {
        color: "#38bdf8",
        title: "Budget & Hindi Voice → Gemini",
        desc: "Helium for scale + Live 4 for translation.",
      },
    ],
    footerLeft: "Full Guide: aimasterblog.in",
    footerRight: "Save & Share ⚡",
  });

  // Pinterest Vertical Pin (1000x1500 - 2:3)
  await createCoverSlide(
    path.join(OUT_DIR, "pinterest-pin.jpg"),
    1000,
    1500,
    "HINDI + ENGLISH GUIDE",
    "",
    [
      { text: "GPT-6.3 Astra vs", accent: false },
      { text: "Claude Opus 5.6 vs", accent: true },
      { text: "Gemini Helium", accent: false },
    ],
    ["Dec 2026 Comparison, API Pricing", "& Best AI Model for Indian Users"],
    "Read Now →"
  );

  // YouTube Short 60-sec Script
  const shortScript = `# YouTube Short Script — December 2026 AI Models (50–60 sec)

## Title Options
- December 2026 AI Dhamaka! GPT-6.3 Astra vs Claude Opus 5.6 vs Gemini Helium #AI #Shorts
- Kaunsa AI Model Best Hai 2026 End Me? (Hinglish Quick Guide) #AITools

## Voiceover Script (Hinglish, crisp pace)
[0-5s HOOK]
Sirf 10 din ke andar OpenAI, Anthropic, aur Google ne apne sabse bade AI models launch kar diye! Kaunsa best hai? 45 second me samjho.

[5-17s GPT-6.3 ASTRA]
11 December ko aaya OpenAI ka GPT-6.3 Astra. 1 million se bada context, native audio-video understanding, aur deep reasoning — par API pricing premium hai, lagbhag 8 aur 40 dollars per million tokens.

[17-29s CLAUDE OPUS 5.6]
21 December ko aaya Claude Opus 5.6. Developers ke liye beast — ghanton tak autonomous coding, 3D spatial thinking, aur price half hai: 4 aur 20 dollars!

[29-42s GEMINI HELIUM & LIVE]
18 December ko Google ne diya Gemini Helium — fast, sasta, aur parallel AI agents ke liye best. Plus Gemini 4 Live Translate 70+ languages me 2 second se kam me Hindi-English translate karta hai!

[42-55s VERDICT + CTA]
Coding? Opus 5.6. Heavy video-audio? GPT-6.3 Astra. Budget aur Hindi voice? Gemini! Full comparison aimasterblog.in par padho — aur subscribe karo AI Master ko!

## Description
Full Hinglish breakdown: https://www.aimasterblog.in/blog/december-2026-ai-models-comparison

#AI #GPT63Astra #ClaudeOpus56 #GeminiHelium #Gemini4Live #AIIndia #Hinglish #Shorts
`;
  fs.writeFileSync(path.join(OUT_DIR, "youtube-short-script.md"), shortScript, "utf8");

  console.log("Generated social kit in:", OUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
