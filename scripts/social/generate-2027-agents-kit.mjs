import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const SLUG = "india-ai-agents-reality-2027";
const SRC_COVER = "C:\\Users\\Heman\\.gemini\\antigravity\\brain\\63cea6fd-f36e-4e7a-a7c5-70f8cf850f7b\\ai_agents_indian_enterprise_2027_cover_1798340905240.jpg";
const BLOG_COVER = path.join(ROOT, "public", "blogs", `${SLUG}.jpg`);
const OUT_DIR = path.join(ROOT, "public", "social", SLUG);
const SHORT_FRAMES = path.join(OUT_DIR, "short-frames");
const LOGO_PATH = path.join(ROOT, "public", "logo.svg");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(SHORT_FRAMES, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function defs(accent = "#f97316", accent2 = "#22d3ee") {
  return `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#05070f"/>
      <stop offset="55%" stop-color="#091022"/>
      <stop offset="100%" stop-color="#140c09"/>
    </linearGradient>
    <radialGradient id="glow" cx="72%" cy="22%" r="52%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="20%" cy="80%" r="48%">
      <stop offset="0%" stop-color="${accent2}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${accent2}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>`;
}

function card(x, y, w, h, color, label, title, sub = "") {
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="rgba(255,255,255,0.055)" stroke="${color}" stroke-opacity="0.48" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="10" height="${h}" rx="5" fill="${color}"/>
  <text x="${x + 36}" y="${y + 42}" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="${color}" letter-spacing="1.2">${esc(label)}</text>
  <text x="${x + 36}" y="${y + 88}" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#ffffff">${esc(title)}</text>
  ${sub ? `<text x="${x + 36}" y="${y + 122}" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="400" fill="#cbd5e1">${esc(sub)}</text>` : ""}`;
}

function header(W, badge, step = "") {
  return `
  <rect x="0" y="0" width="${W}" height="10" fill="url(#bar)"/>
  <text x="148" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" fill="#ffffff" letter-spacing="1.8">AI MASTER</text>
  <text x="148" y="128" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="600" fill="#94a3b8" letter-spacing="1">AIMASTERBLOG.IN</text>
  ${step ? `<rect x="${W - 186}" y="72" width="114" height="44" rx="22" fill="rgba(249,115,22,0.18)" stroke="rgba(249,115,22,0.6)" stroke-width="1.5"/>
  <text x="${W - 129}" y="101" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#fb923c">${esc(step)}</text>` : ""}
  <rect x="72" y="176" width="${Math.max(240, badge.length * 15 + 48)}" height="46" rx="23" fill="rgba(249,115,22,0.16)" stroke="#fb923c" stroke-width="1.5"/>
  <text x="98" y="206" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#fb923c" letter-spacing="1.5">${esc(badge)}</text>`;
}

function footer(W, H, left, right, progressPct = null) {
  const y = H - 86;
  const barW = W - 144;
  return `
  ${progressPct !== null ? `<rect x="72" y="${y - 34}" width="${barW}" height="8" rx="4" fill="rgba(255,255,255,0.14)"/>
  <rect x="72" y="${y - 34}" width="${Math.round((barW * progressPct) / 100)}" height="8" rx="4" fill="url(#bar)"/>` : `<line x1="72" y1="${y - 30}" x2="${W - 72}" y2="${y - 30}" stroke="rgba(249,115,22,0.38)" stroke-width="2"/>`}
  <text x="72" y="${y + 16}" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="700" fill="#fb923c">${esc(left)}</text>
  <text x="${W - 72}" y="${y + 16}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#94a3b8">${esc(right)}</text>`;
}

async function renderSvg({ outPath, width, height, svg, useCoverBg = false, logoSize = 60, logoTop = 68, logoLeft = 72, isPng = false }) {
  const logoBuf = await sharp(LOGO_PATH).resize(logoSize, logoSize).png().toBuffer();
  const base = useCoverBg
    ? sharp(SRC_COVER).resize(width, height, { fit: "cover", position: "center" }).modulate({ brightness: 0.45, saturation: 1.15 })
    : sharp({ create: { width, height, channels: 4, background: { r: 5, g: 7, b: 15, alpha: 1 } } });

  const pipeline = base.composite([
    { input: Buffer.from(svg), top: 0, left: 0 },
    { input: logoBuf, top: logoTop, left: logoLeft },
  ]);

  if (isPng) await pipeline.png().toFile(outPath);
  else await pipeline.jpeg({ quality: 92 }).toFile(outPath);
  console.log(`Saved ${path.relative(ROOT, outPath)}`);
}

async function main() {
  // 1. Blog Cover (1200x630)
  await sharp(SRC_COVER)
    .resize(1200, 630, { fit: "cover", position: "center" })
    .jpeg({ quality: 88, progressive: true })
    .toFile(BLOG_COVER);
  console.log(`Saved blog cover: ${path.relative(ROOT, BLOG_COVER)}`);

  // 2. Facebook Photo Post (1200x630 branded image)
  await renderSvg({
    outPath: path.join(OUT_DIR, "fb-post.jpg"),
    width: 1200,
    height: 630,
    useCoverBg: true,
    logoSize: 52,
    logoTop: 38,
    logoLeft: 56,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      ${defs("#f97316", "#22d3ee")}
      <rect width="1200" height="630" fill="#05070f" fill-opacity="0.52"/>
      <rect x="0" y="0" width="1200" height="8" fill="url(#bar)"/>
      <text x="122" y="68" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="800" fill="#fff" letter-spacing="1.5">AI MASTER</text>
      <text x="122" y="92" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="600" fill="#94a3b8">AIMASTERBLOG.IN · DEC 2026</text>

      <rect x="56" y="132" width="320" height="40" rx="20" fill="rgba(249,115,22,0.2)" stroke="#fb923c" stroke-width="1.5"/>
      <text x="216" y="159" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#fb923c" letter-spacing="1.2">PWC INDIA 2026 INDEX</text>

      <text x="56" y="254" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#fff">86% AI USE,</text>
      <text x="56" y="340" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#fb923c">23% AGENTS!</text>
      <text x="56" y="405" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="500" fill="#e2e8f0">Indian companies me AI agents ka sabse bada</text>
      <text x="56" y="442" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="500" fill="#e2e8f0">career &amp; freelance gap — 2027 guide.</text>

      <rect x="56" y="492" width="446" height="62" rx="31" fill="url(#bar)"/>
      <text x="279" y="532" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="900" fill="#fff">FULL GUIDE: AIMASTERBLOG.IN</text>
    </svg>`,
  });

  // 3. Instagram Single Post (1080x1350)
  await renderSvg({
    outPath: path.join(OUT_DIR, "ig-single-post.jpg"),
    width: 1080,
    height: 1350,
    useCoverBg: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">
      ${defs("#f97316", "#22d3ee")}
      <rect width="1080" height="1350" fill="#05070f" fill-opacity="0.58"/>
      <rect width="1080" height="1350" fill="url(#glow)"/>
      ${header(1080, "INDIA AI REALITY · 2026")}

      <text x="72" y="380" font-family="Segoe UI, Arial, sans-serif" font-size="140" font-weight="900" fill="#ffffff">86%</text>
      <text x="72" y="440" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="600" fill="#e2e8f0">Indian companies scaling AI</text>

      <text x="72" y="610" font-family="Segoe UI, Arial, sans-serif" font-size="140" font-weight="900" fill="#fb923c">23%</text>
      <text x="72" y="670" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="600" fill="#e2e8f0">Deploying AI Agents in production</text>

      ${card(72, 756, 936, 148, "#22d3ee", "WHY THIS MATTERS", "2027 Ka Sabse Bada Career Gap", "Companies want safe, human-approved AI workflows.")}
      ${card(72, 934, 936, 148, "#f97316", "SOURCE · DEC 2026", "PwC India · TCS · Cognizant", "Real numbers + 4-step Hinglish roadmap on blog.")}

      ${footer(1080, 1350, "Full guide: aimasterblog.in", "Save this post")}
    </svg>`,
  });

  // 4. Instagram 4-Slide Carousel (1080x1350) + Pinterest 4-Slide Carousel (1000x1500)
  const slideConfigs = [
    {
      idx: 1,
      badge: "AI AGENTS · INDIA 2027",
      useBg: true,
      accent: "#f97316",
      accent2: "#22d3ee",
      titleLines: [
        { text: "86% AI USE,", color: "#fff" },
        { text: "SIRF 23% AI", color: "#fb923c" },
        { text: "AGENTS!", color: "#fff" },
      ],
      sub: "India ka 2027 me sabse bada skill gap.",
      cards: [
        { color: "#34d399", label: "PWC INDIA 2026", title: "86% Scaling AI", sub: "76% companies seeing measurable returns" },
        { color: "#f97316", label: "PRODUCTION GAP", title: "Only 23% Agents Live", sub: "Human-approved workflows ki heavy demand" },
      ],
      footLeft: "Swipe for the roadmap →",
    },
    {
      idx: 2,
      badge: "LIVE IN INDIA · DEC 2026",
      useBg: false,
      accent: "#22d3ee",
      accent2: "#f97316",
      titleLines: [
        { text: "BADE BRANDS", color: "#fff" },
        { text: "KYA KAR RAHE", color: "#22d3ee" },
        { text: "HAIN?", color: "#fff" },
      ],
      sub: "Verified late-December 2026 rollouts:",
      cards: [
        { color: "#f97316", label: "COGNIZANT · DEC 21", title: "Agentic Finance Suite", sub: "Oracle Cloud + OpenAI + strict controls" },
        { color: "#22d3ee", label: "TCS · DEC 24", title: "Agent Orchestration", sub: "Gartner Hype Cycle Manufacturing 2026" },
        { color: "#34d399", label: "INDIAMART · BFSI", title: "1L Calls/Day Live", sub: "IM VANI voice agent ~95% automated" },
      ],
      footLeft: "Next: Chatbot vs Agent →",
    },
    {
      idx: 3,
      badge: "CORE DIFFERENCE",
      useBg: false,
      accent: "#a78bfa",
      accent2: "#f97316",
      titleLines: [
        { text: "CHATBOT VS", color: "#fff" },
        { text: "REAL AI AGENT", color: "#fb923c" },
      ],
      sub: "Asli farak workflow execution me hai:",
      cards: [
        { color: "#94a3b8", label: "NORMAL CHATBOT", title: "Sawal → Text Jawab", sub: "Copy-paste aapko khud karna padta hai" },
        { color: "#f97316", label: "REAL AI AGENT", title: "Trigger → Draft → Approve", sub: "Human check ke baad auto-publish & report" },
        { color: "#34d399", label: "HUMAN-IN-THE-LOOP", title: "Safe & Reliable Control", sub: "Isliye enterprises aise builders dhoondhti hain" },
      ],
      footLeft: "Next: 2027 Action Plan →",
    },
    {
      idx: 4,
      badge: "2027 ACTION PLAN",
      useBg: false,
      accent: "#f97316",
      accent2: "#ec4899",
      titleLines: [
        { text: "AAJ SE KYA", color: "#fff" },
        { text: "SEEKHEIN?", color: "#fb923c" },
      ],
      sub: "3 simple wins agle 30 din me:",
      cards: [
        { color: "#34d399", label: "FRESHERS", title: "1 Working Mini-Agent", sub: "Resume screener ya invoice reader project" },
        { color: "#f97316", label: "FREELANCERS", title: "Safe SME Automations", sub: "WhatsApp replies, GST billing, content kit" },
        { color: "#22d3ee", label: "FULL GUIDE + 1000 PROMPTS", title: "aimasterblog.in/prompts", sub: "93-page playbook sirf ₹199 (Topmate)" },
      ],
      footLeft: "Save & Share @ai_masterblog",
    },
  ];

  // Render Instagram Carousel (1080x1350) AND Pinterest Carousel (1000x1500)
  for (const s of slideConfigs) {
    // IG 1080x1350
    await renderSvg({
      outPath: path.join(OUT_DIR, `ig-slide-${s.idx}.jpg`),
      width: 1080,
      height: 1350,
      useCoverBg: s.useBg,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">
        ${defs(s.accent, s.accent2)}
        <rect width="1080" height="1350" fill="${s.useBg ? "#05070f" : "url(#bg)"}" fill-opacity="${s.useBg ? "0.6" : "1"}"/>
        <rect width="1080" height="1350" fill="url(#glow)"/>
        <rect width="1080" height="1350" fill="url(#glow2)"/>
        ${header(1080, s.badge, `${s.idx} / 4`)}
        ${s.titleLines.map((l, i) => `<text x="72" y="${340 + i * 86}" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="${l.color}">${esc(l.text)}</text>`).join("")}
        <text x="72" y="${340 + s.titleLines.length * 86 + 18}" font-family="Segoe UI, Arial, sans-serif" font-size="31" font-weight="500" fill="#e2e8f0">${esc(s.sub)}</text>
        ${s.cards.map((c, i) => card(72, 340 + s.titleLines.length * 86 + 70 + i * 172, 936, 148, c.color, c.label, c.title, c.sub)).join("")}
        ${footer(1080, 1350, s.footLeft, "@ai_masterblog", s.idx * 25)}
      </svg>`,
    });

    // Pinterest 1000x1500
    await renderSvg({
      outPath: path.join(OUT_DIR, `pin-slide-${s.idx}.jpg`),
      width: 1000,
      height: 1500,
      useCoverBg: s.useBg,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500">
        ${defs(s.accent, s.accent2)}
        <rect width="1000" height="1500" fill="${s.useBg ? "#05070f" : "url(#bg)"}" fill-opacity="${s.useBg ? "0.6" : "1"}"/>
        <rect width="1000" height="1500" fill="url(#glow)"/>
        <rect width="1000" height="1500" fill="url(#glow2)"/>
        ${header(1000, s.badge, `${s.idx} / 4`)}
        ${s.titleLines.map((l, i) => `<text x="72" y="${360 + i * 92}" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="${l.color}">${esc(l.text)}</text>`).join("")}
        <text x="72" y="${360 + s.titleLines.length * 92 + 24}" font-family="Segoe UI, Arial, sans-serif" font-size="31" font-weight="500" fill="#e2e8f0">${esc(s.sub)}</text>
        ${s.cards.map((c, i) => card(72, 360 + s.titleLines.length * 92 + 88 + i * 184, 856, 156, c.color, c.label, c.title, c.sub)).join("")}
        ${footer(1000, 1500, s.footLeft, "aimasterblog.in", s.idx * 25)}
      </svg>`,
    });
  }

  // 5. YouTube Short 5 Vertical Frames (1080x1920 PNG)
  const ytSlides = [
    {
      idx: 1,
      badge: "BREAKING · DEC 2026",
      useBg: true,
      accent: "#f97316",
      accent2: "#22d3ee",
      big: ["86% AI USE", "SIRF 23%", "AGENTS!"],
      bigColors: ["#fff", "#fb923c", "#fff"],
      sub: "2027 ka sabse bada India AI opportunity",
      cards: [
        { color: "#34d399", label: "PWC INDIA 2026", title: "86% Scaling AI", sub: "76% already getting returns" },
        { color: "#f97316", label: "HUGE GAP", title: "23% Production Agents", sub: "Human-approved workflows needed" },
      ],
      foot: "Watch till end for 2027 roadmap",
    },
    {
      idx: 2,
      badge: "PWC INDIA INDEX",
      useBg: false,
      accent: "#22d3ee",
      accent2: "#3b82f6",
      big: ["MATURITY", "SCORE", "67.9 / 100"],
      bigColors: ["#fff", "#fff", "#22d3ee"],
      sub: "Demand high, execution talent kam!",
      cards: [
        { color: "#22d3ee", label: "READINESS", title: "Strong AI Adoption", sub: "Enterprises want measurable workflows" },
        { color: "#fbbf24", label: "CAUTION", title: "Full Autonomy Low", sub: "Human-in-the-loop mandatory hai" },
        { color: "#34d399", label: "OPPORTUNITY", title: "Next 12–18 Months", sub: "Builders & freelancers ke liye goldmine" },
      ],
      foot: "Next: TCS, Cognizant & IndiaMART →",
    },
    {
      idx: 3,
      badge: "LIVE DEPLOYMENTS",
      useBg: false,
      accent: "#f97316",
      accent2: "#34d399",
      big: ["REAL", "COMPANIES", "LIVE NOW"],
      bigColors: ["#fff", "#fb923c", "#fff"],
      sub: "Late December 2026 enterprise rollouts:",
      cards: [
        { color: "#f97316", label: "COGNIZANT · DEC 21", title: "Agentic Finance Suite", sub: "Oracle Cloud + OpenAI + controls" },
        { color: "#22d3ee", label: "TCS · DEC 24", title: "Agent Orchestration", sub: "Gartner Hype Cycle Manufacturing" },
        { color: "#34d399", label: "INDIAMART", title: "1L Calls / Day", sub: "IM VANI voice agent ~95% automated" },
      ],
      foot: "Next: Chatbot vs Agent →",
    },
    {
      idx: 4,
      badge: "ASLI FARAK",
      useBg: false,
      accent: "#a78bfa",
      accent2: "#f97316",
      big: ["CHATBOT VS", "AI AGENT"],
      bigColors: ["#fff", "#a78bfa"],
      sub: "Interview aur clients ke liye samjho:",
      cards: [
        { color: "#94a3b8", label: "CHATBOT", title: "Sawal → Text Reply", sub: "Bas answer deta hai, kaam nahi karta" },
        { color: "#f97316", label: "AI AGENT", title: "Trigger → Draft → Check", sub: "Human approval ke baad auto execute" },
        { color: "#34d399", label: "REAL RESULT", title: "Time + Error Reduction", sub: "Trigger se final report tak end-to-end" },
      ],
      foot: "Next: Final CTA →",
    },
    {
      idx: 5,
      badge: "2027 ROADMAP",
      useBg: false,
      accent: "#f97316",
      accent2: "#ec4899",
      big: ["SAFE AI", "WORKFLOWS", "SEEKHO!"],
      bigColors: ["#fff", "#fb923c", "#fff"],
      sub: "Freshers, Freelancers & SME Owners:",
      cards: [
        { color: "#34d399", label: "READ FULL GUIDE", title: "aimasterblog.in", sub: "India AI Agents 2027 full Hinglish post" },
        { color: "#f97316", label: "1,000 AI PROMPTS PDF", title: "aimasterblog.in/prompts", sub: "93 pages · 10 chapters · sirf ₹199" },
      ],
      foot: "Like · Save · Subscribe @aimasterblog",
    },
  ];

  for (const s of ytSlides) {
    const startY = 390;
    const afterBig = startY + s.big.length * 102 + 24;
    await renderSvg({
      outPath: path.join(SHORT_FRAMES, `scene-${s.idx}.png`),
      width: 1080,
      height: 1920,
      useCoverBg: s.useBg,
      isPng: true,
      logoSize: 72,
      logoTop: 88,
      logoLeft: 72,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
        ${defs(s.accent, s.accent2)}
        <rect width="1080" height="1920" fill="${s.useBg ? "#05070f" : "url(#bg)"}" fill-opacity="${s.useBg ? "0.62" : "1"}"/>
        <rect width="1080" height="1920" fill="url(#glow)"/>
        <rect width="1080" height="1920" fill="url(#glow2)"/>
        <rect x="0" y="0" width="1080" height="12" fill="url(#bar)"/>
        <text x="162" y="132" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#fff" letter-spacing="2">AI MASTER</text>
        <text x="162" y="160" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="600" fill="#94a3b8">AIMASTERBLOG.IN</text>
        <rect x="866" y="96" width="142" height="50" rx="25" fill="rgba(249,115,22,0.18)" stroke="#fb923c" stroke-width="2"/>
        <text x="937" y="129" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c">${s.idx} / 5</text>

        <rect x="72" y="232" width="${Math.max(280, s.badge.length * 16 + 52)}" height="52" rx="26" fill="rgba(249,115,22,0.18)" stroke="#fb923c" stroke-width="2"/>
        <text x="98" y="266" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="#fb923c" letter-spacing="1.6">${esc(s.badge)}</text>

        ${s.big.map((t, i) => `<text x="72" y="${startY + i * 102}" font-family="Segoe UI, Arial, sans-serif" font-size="94" font-weight="900" fill="${s.bigColors[i]}">${esc(t)}</text>`).join("")}
        <text x="72" y="${afterBig}" font-family="Segoe UI, Arial, sans-serif" font-size="35" font-weight="500" fill="#e2e8f0">${esc(s.sub)}</text>

        ${s.cards.map((c, i) => card(72, afterBig + 66 + i * 184, 936, 158, c.color, c.label, c.title, c.sub)).join("")}

        <!-- Safe zone above YouTube Shorts UI -->
        <rect x="72" y="1596" width="936" height="10" rx="5" fill="rgba(255,255,255,0.14)"/>
        <rect x="72" y="1596" width="${Math.round(936 * (s.idx / 5))}" height="10" rx="5" fill="url(#bar)"/>
        <text x="72" y="1652" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#fb923c">${esc(s.foot)}</text>
        <text x="1008" y="1652" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#94a3b8">@aimasterblog</text>
      </svg>`,
    });
  }

  console.log("\nALL assets generated cleanly!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
