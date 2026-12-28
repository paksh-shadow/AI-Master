import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const SLUG = "india-ai-2026-review-2027-jobs";
const OUT = path.join(ROOT, "public", "social", SLUG);
const COVER = path.join(ROOT, "public", "blogs", `${SLUG}.jpg`);
const LOGO = path.join(ROOT, "public", "logo.svg");
fs.mkdirSync(OUT, { recursive: true });

async function bg(w, h, dark = 0.72) {
  const base = await sharp(COVER).resize(w, h, { fit: "cover" }).blur(1.5).toBuffer();
  const veil = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#05070f" stop-opacity="${Math.min(0.95, dark + 0.14)}"/>
        <stop offset="50%" stop-color="#05070f" stop-opacity="${dark}"/>
        <stop offset="100%" stop-color="#05070f" stop-opacity="0.96"/>
      </linearGradient>
      <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f97316"/>
        <stop offset="50%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#10b981"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <rect width="${w}" height="8" fill="url(#bar)"/>
  </svg>`);
  return sharp(base).composite([{ input: veil }]).png().toBuffer();
}

async function headerSvg(w, badgeText) {
  const logoBuf = await sharp(LOGO).resize(52, 52).png().toBuffer();
  const bx = w - 188;
  return {
    svg: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="120">
      <text x="128" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="900" fill="#ffffff" letter-spacing="1.6">AI MASTER</text>
      <text x="128" y="90" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#94a3b8" letter-spacing="1.1">AIMASTERBLOG.IN · DEC 2026</text>
      ${badgeText ? `<rect x="${bx}" y="42" width="128" height="42" rx="21" fill="rgba(249,115,22,0.14)" stroke="#fb923c" stroke-width="1.8"/><text x="${bx + 64}" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#fdba74">${badgeText}</text>` : ""}
    </svg>`),
    logoBuf,
  };
}

function pill(x, y, text, color = "#fb923c") {
  const w = Math.max(200, text.length * 11 + 42);
  return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="20" fill="rgba(5,7,15,0.68)" stroke="${color}" stroke-width="1.6"/>
  <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="${color}" letter-spacing="1.3">${text}</text>`;
}

function card(x, y, w, h, color, tag, title, line1, line2 = "", rightText = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="rgba(8,13,26,0.9)" stroke="${color}" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="8" height="${h}" rx="4" fill="${color}"/>
  <text x="${x + 30}" y="${y + 42}" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="800" fill="${color}" letter-spacing="1">${tag}</text>
  ${rightText ? `<text x="${x + w - 26}" y="${y + 46}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="900" fill="#ffffff">${rightText}</text>` : ""}
  <text x="${x + 30}" y="${y + 82}" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="900" fill="#f8fafc">${title}</text>
  <text x="${x + 30}" y="${y + 116}" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">${line1}</text>
  ${line2 ? `<text x="${x + 30}" y="${y + 146}" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#94a3b8">${line2}</text>` : ""}`;
}

function progressBar(y, w, frac) {
  const pw = w - 128;
  return `<rect x="64" y="${y}" width="${pw}" height="6" rx="3" fill="rgba(255,255,255,0.14)"/>
  <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="50%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
  <rect x="64" y="${y}" width="${Math.round(pw * frac)}" height="6" rx="3" fill="url(#pg)"/>`;
}

async function saveJpg(file, w, h, dark, body, badgeText = "") {
  const base = await bg(w, h, dark);
  const { svg: hdr, logoBuf } = await headerSvg(w, badgeText);
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);
  await sharp(base)
    .composite([
      { input: hdr, top: 20, left: 0 },
      { input: logoBuf, top: 44, left: 60 },
      { input: overlay, top: 0, left: 0 },
    ])
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(path.join(OUT, file));
  console.log(`Saved ${file}`);
}

async function main() {
  // 1. IG Single Post (1080x1350)
  await saveJpg("ig-single-post.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "INDIA AI 2026 REVIEW", "#fb923c")}
    <text x="64" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="76" font-weight="900" fill="#ffffff">$200B+ AI</text>
    <text x="64" y="378" font-family="Segoe UI, Arial, sans-serif" font-size="74" font-weight="900" fill="#fb923c">WAVE IN INDIA</text>
    <text x="64" y="438" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#f8fafc">2026 Ke 4 Sabse Bade Milestones + 2027 Jobs</text>
    <text x="64" y="480" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#94a3b8">Verified PIB &amp; industry data — Hinglish mein seedha sach.</text>

    ${card(64, 536, 952, 168, "#f97316", "SUMMIT · FEB 2026", "India AI Impact Summit", "New Delhi Declaration — 92 countries aligned.", "Compute, data centers &amp; infra pledges.", "$200B+")}
    ${card(64, 728, 952, 168, "#f8fafc", "CHIPS &amp; HARDWARE", "Semicon 2.0 Approved", "Chip design, fabs, packaging &amp; talent push.", "6 pillars under India Semiconductor Mission.", "₹1.27L Cr")}
    ${card(64, 920, 952, 168, "#10b981", "STARTUPS &amp; MODELS", "AI Funding Nearly Doubled", "Shift from demos to enterprise ROI &amp; agents.", "1-Trillion-parameter sovereign model race.", "$1.6B+")}

    <rect x="64" y="1126" width="952" height="84" rx="18" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
    <text x="540" y="1177" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#6ee7b7">2027 Jobs Guide + Free PDF: aimasterblog.in</text>

    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#fb923c">Save karo &amp; share karo!</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `);

  // 2. IG Carousel Slide 1/4
  await saveJpg("ig-slide-1.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "2026 → 2027 RECAP", "#fb923c")}
    <text x="64" y="298" font-family="Segoe UI, Arial, sans-serif" font-size="80" font-weight="900" fill="#ffffff">INDIA KA</text>
    <text x="64" y="384" font-family="Segoe UI, Arial, sans-serif" font-size="80" font-weight="900" fill="#fb923c">$200B+ AI YEAR</text>
    <text x="64" y="446" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#f8fafc">Semicon 2.0, Startups Aur Tech Jobs Ka Sach</text>

    <rect x="64" y="514" width="458" height="236" rx="22" fill="rgba(249,115,22,0.12)" stroke="#f97316" stroke-width="2"/>
    <text x="293" y="576" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#fb923c">AI PLEDGES</text>
    <text x="293" y="652" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="60" font-weight="900" fill="#ffffff">$200B+</text>
    <text x="293" y="704" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">92 countries aligned</text>

    <rect x="558" y="514" width="458" height="236" rx="22" fill="rgba(248,250,252,0.08)" stroke="#e2e8f0" stroke-width="2"/>
    <text x="787" y="576" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#e2e8f0">SEMICON 2.0</text>
    <text x="787" y="652" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="900" fill="#ffffff">₹1.27L Cr</text>
    <text x="787" y="704" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">6 chip &amp; fab pillars</text>

    <rect x="64" y="782" width="458" height="236" rx="22" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
    <text x="293" y="844" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#34d399">AI STARTUPS</text>
    <text x="293" y="920" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="900" fill="#ffffff">$1.6B+</text>
    <text x="293" y="972" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">~74–96% YoY surge</text>

    <rect x="558" y="782" width="458" height="236" rx="22" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" stroke-width="2"/>
    <text x="787" y="844" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#67e8f9">MODEL GOAL</text>
    <text x="787" y="920" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="900" fill="#ffffff">1 Trillion</text>
    <text x="787" y="972" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">Params (Sarvam/BharatGen)</text>

    ${progressBar(1208, 1080, 0.25)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#fb923c">Swipe: Semicon 2.0 &amp; Startups →</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "1 / 4");

  // 3. IG Carousel Slide 2/4
  await saveJpg("ig-slide-2.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "HARDWARE &amp; STARTUPS", "#10b981")}
    <text x="64" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="900" fill="#ffffff">SIRF SOFTWARE</text>
    <text x="64" y="366" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="900" fill="#10b981">NAHI, CHIPS BHI</text>

    ${card(64, 434, 952, 198, "#f97316", "SEMICON 2.0 · ₹1,27,500 CR", "6-Pillar Semiconductor Push", "✓ Chip design startups + R&amp;D + talent", "✓ Fabs, advanced packaging &amp; materials", "HARDWARE")}
    ${card(64, 664, 952, 198, "#10b981", "STARTUP SHIFT · $1.6B–$1.78B", "Wrappers Out, ROI Agents In", "✓ Investors backing production AI agents", "✓ Voice AI, BHASHINI &amp; Physical AI push", "FUNDING")}
    ${card(64, 894, 952, 198, "#22d3ee", "SOVEREIGN AI", "1-Trillion-Parameter Race", "✓ IndiaAI Mission subsidized GPU compute", "✓ Indic models targeting frontier scale", "INDIA")}

    ${progressBar(1208, 1080, 0.5)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#34d399">Next: Tech Jobs Ka Sach →</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "2 / 4");

  // 4. IG Carousel Slide 3/4
  await saveJpg("ig-slide-3.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "JOBS REALITY CHECK", "#f97316")}
    <text x="64" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="900" fill="#ffffff">TECH JOBS 2027:</text>
    <text x="64" y="366" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="900" fill="#fb923c">ASLI SCENE</text>

    ${card(64, 444, 952, 240, "#f87171", "PRESSURE BADHA HAI", "Traditional Bulk Entry Roles", "✗ Routine boilerplate coding &amp; basic scripts", "✗ Manual testing &amp; repetitive L1 support", "SLOW")}
    ${card(64, 720, 952, 240, "#10b981", "ASLI HIRING BOOM", "Skills-First AI Roles", "✓ AI Workflow &amp; Agent Builders (MCP, APIs)", "✓ Data Eng, Cloud, Security &amp; VLSI chips", "GROWING")}

    <rect x="64" y="998" width="952" height="114" rx="18" fill="rgba(249,115,22,0.14)" stroke="#f97316" stroke-width="2"/>
    <text x="540" y="1048" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="900" fill="#fdba74">BOTTOM LINE</text>
    <text x="540" y="1086" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#f8fafc">Degree + 2–3 deployed projects = sabse bada edge!</text>

    ${progressBar(1208, 1080, 0.75)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#fb923c">Next: 4-Step Action Plan →</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "3 / 4");

  // 5. IG Carousel Slide 4/4
  await saveJpg("ig-slide-4.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "2027 ACTION PLAN", "#10b981")}
    <text x="64" y="290" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="900" fill="#ffffff">2027 SE PEHLE</text>
    <text x="64" y="362" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="900" fill="#10b981">YE 4 KAAM KARO</text>

    <rect x="64" y="430" width="952" height="470" rx="22" fill="rgba(8,13,26,0.92)" stroke="rgba(255,255,255,0.14)" stroke-width="1.8"/>
    ${[
      ["1", "#f97316", "Free tiers master karo pehle", "ChatGPT, Claude &amp; Gemini free se start karo."],
      ["2", "#f8fafc", "1 real problem solve karo", "GitHub/portfolio par working workflow daalo."],
      ["3", "#10b981", "Verification &amp; guardrails seekho", "Facts check + testing = aapki real value."],
      ["4", "#22d3ee", "Apna role track follow karo", "Students, Freelancers ya Business roadmap."],
    ].map(([n, c, t, s], i) => {
      const yy = 496 + i * 106;
      return `<circle cx="118" cy="${yy}" r="24" fill="${c}"/>
      <text x="118" y="${yy + 8}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#05070f">${n}</text>
      <text x="166" y="${yy - 4}" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#f8fafc">${t}</text>
      <text x="166" y="${yy + 28}" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#94a3b8">${s}</text>`;
    }).join("")}

    <defs><linearGradient id="cta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
    <rect x="64" y="952" width="952" height="156" rx="22" fill="url(#cta)"/>
    <text x="540" y="1018" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="31" font-weight="900" fill="#05070f">FULL REPORT + FREE STARTER PDF</text>
    <text x="540" y="1064" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="#0f172a">aimasterblog.in  ·  1,000 Prompts (₹199)</text>

    ${progressBar(1208, 1080, 1.0)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#34d399">Save &amp; share with friends!</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "4 / 4");

  // 6. Pinterest Pin (1000x1500)
  await saveJpg("pin-main.jpg", 1000, 1500, 0.72, `
    ${pill(60, 174, "INDIA AI 2026–2027 REPORT", "#fb923c")}
    <text x="60" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#ffffff">India’s $200B+</text>
    <text x="60" y="370" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#fb923c">AI Leap (2027)</text>
    <text x="60" y="428" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#f8fafc">Semicon 2.0, Startups &amp; Tech Jobs Guide</text>

    ${card(60, 496, 880, 174, "#f97316", "AI IMPACT SUMMIT", "$200B+ Pledges", "New Delhi Declaration — 92 countries.", "Compute, data centers &amp; infra wave.", "2026")}
    ${card(60, 694, 880, 174, "#f8fafc", "SEMICON 2.0", "₹1,27,500 Crore Program", "Chip design, fabs, packaging &amp; R&amp;D.", "New VLSI &amp; hardware-AI opportunities.", "CHIPS")}
    ${card(60, 892, 880, 174, "#10b981", "STARTUPS &amp; MODELS", "$1.6B+ Startup Funding", "Focus shifted to production AI agents.", "Sarvam/BharatGen 1T-param push.", "GROW")}
    ${card(60, 1090, 880, 174, "#22d3ee", "JOBS ROADMAP", "Skills-First Hiring 2027", "Build 2–3 deployed projects (RAG/MCP).", "Cloud, Data &amp; AI Workflow roles lead.", "CAREER")}

    <defs><linearGradient id="pcta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
    <rect x="60" y="1298" width="880" height="106" rx="22" fill="url(#pcta)"/>
    <text x="500" y="1348" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#05070f">READ FULL HINGLISH REPORT →</text>
    <text x="500" y="1382" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#0f172a">aimasterblog.in · Free Starter Kit PDF</text>

    <text x="60" y="1454" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#fb923c">Save for 2027!</text>
    <text x="940" y="1454" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#cbd5e1">aimasterblog.in</text>
  `);

  // 7. Facebook Post (1200x630)
  await saveJpg("fb-post.jpg", 1200, 630, 0.72, `
    <text x="600" y="198" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="52" font-weight="900" fill="#ffffff">India’s $200B+ AI Year in Review</text>
    <text x="600" y="246" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="700" fill="#fb923c">Semicon 2.0, Trillion-Param Models &amp; 2027 Tech Jobs Reality</text>

    <rect x="64" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#f97316" stroke-width="2.2"/>
    <text x="232" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#fb923c">INFRA PLEDGES</text>
    <text x="232" y="384" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#ffffff">$200B+</text>
    <text x="232" y="428" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#cbd5e1">92 Countries Aligned</text>
    <text x="232" y="468" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#fdba74">India AI Impact Summit</text>

    <rect x="432" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#e2e8f0" stroke-width="2.2"/>
    <text x="600" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#e2e8f0">SEMICON 2.0</text>
    <text x="600" y="384" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#ffffff">₹1.27L Cr</text>
    <text x="600" y="428" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#cbd5e1">6 Chip &amp; Fab Pillars</text>
    <text x="600" y="468" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#cbd5e1">Hardware + AI Ecosystem</text>

    <rect x="800" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#10b981" stroke-width="2.2"/>
    <text x="968" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#34d399">STARTUPS</text>
    <text x="968" y="384" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#ffffff">$1.6B+</text>
    <text x="968" y="428" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#cbd5e1">1T-Param Model Push</text>
    <text x="968" y="468" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#6ee7b7">Skills-First Hiring 2027</text>

    <defs><linearGradient id="fcta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
    <rect x="310" y="534" width="580" height="58" rx="29" fill="url(#fcta)"/>
    <text x="600" y="572" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="900" fill="#05070f">FULL REPORT: AIMASTERBLOG.IN</text>
  `);
}

main().catch((e) => { console.error(e); process.exit(1); });
