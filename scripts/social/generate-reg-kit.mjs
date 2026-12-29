import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const SLUG = "global-ai-regulation-dec-2026-update";
const OUT = path.join(ROOT, "public", "social", SLUG);
const COVER = path.join(ROOT, "public", "blogs", `${SLUG}.jpg`);
const LOGO = path.join(ROOT, "public", "logo.svg");

fs.mkdirSync(OUT, { recursive: true });

async function bg(w, h, dark = 0.72) {
  const base = await sharp(COVER).resize(w, h, { fit: "cover" }).blur(1.8).toBuffer();
  const veil = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#05070f" stop-opacity="${Math.min(0.95, dark + 0.14)}"/>
        <stop offset="50%" stop-color="#05070f" stop-opacity="${dark}"/>
        <stop offset="100%" stop-color="#05070f" stop-opacity="0.96"/>
      </linearGradient>
      <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#22d3ee"/>
        <stop offset="50%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#a78bfa"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <rect width="${w}" height="8" fill="url(#bar)"/>
  </svg>`);
  return sharp(base).composite([{ input: veil }]).png().toBuffer();
}

async function headerSvg(w, badgeText) {
  const circleMask = Buffer.from(`<svg width="54" height="54"><circle cx="27" cy="27" r="26" fill="#fff"/></svg>`);
  const logoBuf = await sharp(LOGO).resize(54, 54).composite([{ input: circleMask, blend: "dest-in" }]).png().toBuffer();
  const bx = w - 188;
  return {
    svg: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="120">
      <text x="128" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="900" fill="#ffffff" letter-spacing="1.6">AI MASTER</text>
      <text x="128" y="90" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#94a3b8" letter-spacing="1.1">AIMASTERBLOG.IN · GLOBAL BRIEF</text>
      ${badgeText ? `<rect x="${bx}" y="42" width="128" height="42" rx="21" fill="rgba(245,158,11,0.14)" stroke="#fbbf24" stroke-width="1.8"/><text x="${bx + 64}" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#fde68a">${badgeText}</text>` : ""}
    </svg>`),
    logoBuf,
  };
}

function pill(x, y, text, color = "#fbbf24") {
  const w = Math.max(210, text.length * 11.2 + 44);
  return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="20" fill="rgba(5,7,15,0.72)" stroke="${color}" stroke-width="1.6"/>
  <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="${color}" letter-spacing="1.3">${text}</text>`;
}

function card(x, y, w, h, color, tag, title, line1, line2 = "", rightText = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="rgba(8,13,26,0.9)" stroke="${color}" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="8" height="${h}" rx="4" fill="${color}"/>
  <text x="${x + 30}" y="${y + 42}" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="800" fill="${color}" letter-spacing="1">${tag}</text>
  ${rightText ? `<text x="${x + w - 26}" y="${y + 46}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="900" fill="#ffffff">${rightText}</text>` : ""}
  <text x="${x + 30}" y="${y + 82}" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="900" fill="#f8fafc">${title}</text>
  <text x="${x + 30}" y="${y + 116}" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">${line1}</text>
  ${line2 ? `<text x="${x + 30}" y="${y + 146}" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#94a3b8">${line2}</text>` : ""}`;
}

function progressBar(y, w, frac) {
  const pw = w - 128;
  return `<rect x="64" y="${y}" width="${pw}" height="6" rx="3" fill="rgba(255,255,255,0.14)"/>
  <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#22d3ee"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs>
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

async function makeEditorialPoster() {
  // High-craft Swiss / Economist Editorial Poster (1080x1350, sharp & collectible!)
  const circleMask = Buffer.from(`<svg width="58" height="58"><circle cx="29" cy="29" r="28" fill="#fff"/></svg>`);
  const logoBuf = await sharp(LOGO).resize(58, 58).composite([{ input: circleMask, blend: "dest-in" }]).png().toBuffer();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
    <defs>
      <radialGradient id="pbg" cx="50%" cy="32%" r="72%">
        <stop offset="0%" stop-color="#111827"/>
        <stop offset="55%" stop-color="#060a14"/>
        <stop offset="100%" stop-color="#02040a"/>
      </radialGradient>
      <radialGradient id="amb" cx="50%" cy="22%" r="48%">
        <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="cyn" cx="15%" cy="62%" r="42%">
        <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="vlt" cx="85%" cy="72%" r="42%">
        <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#a78bfa" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#22d3ee"/>
        <stop offset="50%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#a78bfa"/>
      </linearGradient>
    </defs>

    <rect width="1080" height="1350" fill="url(#pbg)"/>
    <rect width="1080" height="1350" fill="url(#amb)"/>
    <rect width="1080" height="1350" fill="url(#cyn)"/>
    <rect width="1080" height="1350" fill="url(#vlt)"/>

    <!-- Editorial Outer Print Frame -->
    <rect x="34" y="34" width="1012" height="1282" rx="18" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>
    <rect x="34" y="34" width="1012" height="8" rx="4" fill="url(#rule)"/>

    <!-- Fine Swiss Grid Lines -->
    <line x1="78" y1="158" x2="1002" y2="158" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
    <line x1="78" y1="530" x2="1002" y2="530" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
    <line x1="78" y1="1126" x2="1002" y2="1126" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>

    <!-- Issue Masthead -->
    <text x="158" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="900" fill="#ffffff" letter-spacing="3">AI MASTER</text>
    <text x="158" y="128" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#94a3b8" letter-spacing="2.2">EDITION № 49 · DECEMBER 2026</text>
    <text x="1000" y="104" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800" fill="#fbbf24" letter-spacing="2">GLOBAL DISPATCH</text>
    <text x="1000" y="128" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#64748b" letter-spacing="1.4">AIMASTERBLOG.IN</text>

    <!-- Monumental Poster Headline -->
    <text x="78" y="236" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#22d3ee" letter-spacing="4">THE RULES JUST CHANGED</text>
    <text x="74" y="328" font-family="Segoe UI, Arial, sans-serif" font-size="94" font-weight="900" fill="#ffffff" letter-spacing="-2">GLOBAL AI</text>
    <text x="74" y="422" font-family="Segoe UI, Arial, sans-serif" font-size="94" font-weight="900" fill="#fbbf24" letter-spacing="-2">RECKONING</text>
    <text x="78" y="486" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" fill="#cbd5e1">Draft Laws, Courtrooms &amp; Chip Controls — Entering 2027</text>

    <!-- 3 Monumental Swiss Number Columns -->
    <rect x="78" y="566" width="290" height="316" rx="18" fill="rgba(34,211,238,0.07)" stroke="rgba(34,211,238,0.45)" stroke-width="1.8"/>
    <text x="108" y="614" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="800" fill="#67e8f9" letter-spacing="2">01 · BEIJING</text>
    <text x="108" y="704" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#ffffff">81</text>
    <text x="108" y="746" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#67e8f9">Articles</text>
    <text x="108" y="790" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#cbd5e1">China’s draft national</text>
    <text x="108" y="818" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#cbd5e1">AI Law sent for its</text>
    <text x="108" y="846" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#e2e8f0">first NPC reading.</text>

    <rect x="395" y="566" width="290" height="316" rx="18" fill="rgba(245,158,11,0.09)" stroke="rgba(245,158,11,0.52)" stroke-width="1.8"/>
    <text x="425" y="614" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="800" fill="#fde68a" letter-spacing="2">02 · U.S. COURTS</text>
    <text x="425" y="704" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#ffffff">9</text>
    <text x="425" y="746" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#fbbf24">AI Labs Sued</text>
    <text x="425" y="790" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#cbd5e1">4-state bipartisan suit</text>
    <text x="425" y="818" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#cbd5e1">calls frontier training</text>
    <text x="425" y="846" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#fef3c7">“ultrahazardous.”</text>

    <rect x="712" y="566" width="290" height="316" rx="18" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.48)" stroke-width="1.8"/>
    <text x="742" y="614" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="800" fill="#ddd6fe" letter-spacing="2">03 · HARDWARE</text>
    <text x="742" y="704" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#ffffff">2</text>
    <text x="742" y="746" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#c4b5fd">Key Loopholes</text>
    <text x="742" y="790" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#cbd5e1">Remote cloud access</text>
    <text x="742" y="818" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#cbd5e1">&amp; diversion loopholes</text>
    <text x="742" y="846" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#ede9fe">targeted by Congress.</text>

    <!-- Editorial Manifesto Strip -->
    <rect x="78" y="920" width="924" height="170" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" stroke-width="1.4"/>
    <rect x="78" y="920" width="8" height="170" rx="4" fill="#fbbf24"/>
    <text x="116" y="972" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#fbbf24" letter-spacing="2.2">THE 2027 BUILDER PRINCIPLE</text>
    <text x="116" y="1020" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="800" fill="#ffffff">Do not hardcode one AI vendor.</text>
    <text x="116" y="1062" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="600" fill="#94a3b8">Add human approvals, audit logs &amp; local open-weight fallbacks.</text>

    <!-- Poster Footer -->
    <text x="78" y="1192" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#22d3ee" letter-spacing="1.8">READ THE FULL BRIEFING</text>
    <text x="78" y="1236" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900" fill="#ffffff">aimasterblog.in</text>
    <text x="78" y="1272" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#94a3b8">Free 1-Page AI Starter Kit PDF  ·  Hinglish &amp; English</text>

    <rect x="734" y="1178" width="268" height="82" rx="16" fill="url(#rule)"/>
    <text x="868" y="1216" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="900" fill="#05070f">SAVE &amp; SHARE</text>
    <text x="868" y="1244" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#0f172a">@ai_masterblog</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .composite([{ input: logoBuf, top: 76, left: 78 }])
    .jpeg({ quality: 94, mozjpeg: true })
    .toFile(path.join(OUT, "poster-global-ai-2027.jpg"));
  console.log("Saved poster-global-ai-2027.jpg");
}

async function main() {
  await makeEditorialPoster();

  // 1. Facebook Post (1200x630)
  await saveJpg("fb-post.jpg", 1200, 630, 0.72, `
    <text x="600" y="196" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="50" font-weight="900" fill="#ffffff">Global AI Lawsuits &amp; Rules (Dec 2026)</text>
    <text x="600" y="246" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#fbbf24">China’s 81-Article AI Bill, 4-State U.S. Lawsuit &amp; Chip Controls</text>

    <rect x="64" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#22d3ee" stroke-width="2.2"/>
    <text x="232" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#67e8f9">CHINA AI BILL</text>
    <text x="232" y="384" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#ffffff">81 Articles</text>
    <text x="232" y="428" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">6 Chapters · First Reading</text>
    <text x="232" y="468" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#7dd3fc">Dec 28, 2026 · NPC</text>

    <rect x="432" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#f59e0b" stroke-width="2.2"/>
    <text x="600" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#fde68a">U.S. LAWSUIT</text>
    <text x="600" y="384" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#ffffff">9 AI Labs</text>
    <text x="600" y="428" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">4 Bipartisan States</text>
    <text x="600" y="468" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#fbbf24">“Ultrahazardous” Claim</text>

    <rect x="800" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#a78bfa" stroke-width="2.2"/>
    <text x="968" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#ddd6fe">CHIP CONTROLS</text>
    <text x="968" y="384" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#ffffff">Tighter Rules</text>
    <text x="968" y="428" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">Cloud &amp; Diversion Loopholes</text>
    <text x="968" y="468" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#c4b5fd">5-Point 2027 Checklist</text>

    <defs><linearGradient id="fcta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#22d3ee"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs>
    <rect x="300" y="534" width="600" height="58" rx="29" fill="url(#fcta)"/>
    <text x="600" y="572" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="900" fill="#05070f">FULL BRIEFING: AIMASTERBLOG.IN</text>
  `);

  // 2. Pinterest Pin (1000x1500)
  await saveJpg("pin-main.jpg", 1000, 1500, 0.72, `
    ${pill(60, 174, "DECEMBER 2026 BRIEFING", "#fbbf24")}
    <text x="60" y="292" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#ffffff">Global AI</text>
    <text x="60" y="368" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#fbbf24">Regulation</text>
    <text x="60" y="426" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#f8fafc">3 Shifts Every Tech Builder Must Track in 2027</text>

    ${card(60, 496, 880, 174, "#22d3ee", "CHINA · DEC 28, 2026", "81-Article Draft AI Law", "6 chapters sent to NPC first reading.", "Tiered risk governance &amp; legal liability.", "DRAFT")}
    ${card(60, 694, 880, 174, "#f59e0b", "U.S. FEDERAL COURT · DEC 16", "4-State Bipartisan Lawsuit", "Names OpenAI, Anthropic, Google, Meta, SpaceX", "+ Alibaba, DeepSeek, Moonshot &amp; Z.ai.", "9 LABS")}
    ${card(60, 892, 880, 174, "#a78bfa", "SEMICONDUCTORS", "Tighter AI Chip Controls", "Targets remote cloud GPU rental loopholes", "&amp; third-country export diversion.", "CHIPS")}
    ${card(60, 1090, 880, 174, "#10b981", "2027 CHECKLIST", "5 Rules for Resilient Builders", "No single-vendor lock-in · Human approvals", "Audit logs · Data minimization · Local LLMs.", "ACTION")}

    <defs><linearGradient id="pcta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#22d3ee"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs>
    <rect x="60" y="1298" width="880" height="106" rx="22" fill="url(#pcta)"/>
    <text x="500" y="1348" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#05070f">READ FULL ENGLISH BRIEFING →</text>
    <text x="500" y="1382" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#0f172a">aimasterblog.in · Free Starter Kit PDF</text>

    <text x="60" y="1454" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#fbbf24">Save for 2027!</text>
    <text x="940" y="1454" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#cbd5e1">aimasterblog.in</text>
  `);

  // 3. FB / IG Story (1080x1920, safe zones!)
  await saveJpg("fb-story.jpg", 1080, 1920, 0.72, `
    <text x="80" y="340" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#fbbf24" letter-spacing="2.2">EDITION № 49 · GLOBAL DISPATCH</text>
    <text x="80" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="88" font-weight="900" fill="#ffffff">GLOBAL AI</text>
    <text x="80" y="566" font-family="Segoe UI, Arial, sans-serif" font-size="88" font-weight="900" fill="#fbbf24">RULES JUST</text>
    <text x="80" y="662" font-family="Segoe UI, Arial, sans-serif" font-size="88" font-weight="900" fill="#22d3ee">CHANGED</text>
    <text x="80" y="730" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="600" fill="#cbd5e1">Late Dec 2026 Briefing for Builders &amp; Users</text>

    ${card(80, 810, 920, 174, "#22d3ee", "CHINA · DEC 28", "81-Article Draft AI Law", "First NPC reading · Tiered risk rules.", "", "81")}
    ${card(80, 1012, 920, 174, "#f59e0b", "U.S. FEDERAL SUIT", "4 States Sue 9 AI Labs", "Calls frontier training “ultrahazardous.”", "", "9")}
    ${card(80, 1214, 920, 174, "#a78bfa", "CHIP CONTROLS", "Cloud &amp; Export Tightening", "Closing remote access loopholes.", "", "2027")}

    <defs><linearGradient id="scta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#22d3ee"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs>
    <rect x="80" y="1444" width="920" height="144" rx="28" fill="url(#scta)"/>
    <text x="540" y="1508" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900" fill="#05070f">READ FULL BRIEFING →</text>
    <text x="540" y="1552" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="800" fill="#0f172a">aimasterblog.in · Free Starter Kit PDF</text>
  `);
}

main().catch((e) => { console.error(e); process.exit(1); });
