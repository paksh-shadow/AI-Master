import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const SLUG = "india-ai-agents-reality-2027";
const OUT = path.join(ROOT, "public", "social", SLUG, "v4-layers");
const LOGO_PATH = path.join(ROOT, "public", "logo.svg");
const EBOOK_COVER = path.join(ROOT, "public", "ebooks", "topmate-cover-1280x720.png");
const BLOG_COVER = path.join(ROOT, "public", "blogs", `${SLUG}.jpg`);

fs.mkdirSync(OUT, { recursive: true });
const W = 1080;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function saveSvg(file, w, h, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(OUT, file));
}

// Render rich highlighted caption pill (array of { t, c } segments across 2 clean lines!)
async function saveCaption(file, line1Segs, line2Segs = [], borderColor = "#f97316") {
  const renderLine = (segs, y, size) => {
    const tspans = segs
      .map((s) => `<tspan fill="${s.c || "#ffffff"}" font-weight="${s.b ? 900 : 700}">${esc(s.t).replace(/ /g, "\u00A0")}</tspan>`)
      .join("");
    return `<text x="490" y="${y}" text-anchor="middle" xml:space="preserve" font-family="Segoe UI, Arial, sans-serif" font-size="${size}">${tspans}</text>`;
  };
  const h = line2Segs.length ? 132 : 96;
  await saveSvg(
    file,
    980,
    h,
    `<rect x="0" y="0" width="980" height="${h}" rx="28" fill="rgba(5,8,18,0.92)" stroke="${borderColor}" stroke-opacity="0.72" stroke-width="2.5"/>
     ${renderLine(line1Segs, line2Segs.length ? 54 : 60, 32)}
     ${line2Segs.length ? renderLine(line2Segs, 100, 32) : ""}`
  );
}

async function main() {
  // 0. Header with Eclipse logo
  const logoBuf = await sharp(LOGO_PATH).resize(60, 60).png().toBuffer();
  const headerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="140">
    <defs><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs>
    <rect x="0" y="0" width="${W}" height="9" fill="url(#hb)"/>
    <text x="140" y="88" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="900" fill="#ffffff" letter-spacing="1.8">AI MASTER</text>
    <text x="140" y="114" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#94a3b8" letter-spacing="1">AIMASTERBLOG.IN</text>
    <rect x="780" y="58" width="244" height="44" rx="22" fill="rgba(249,115,22,0.22)" stroke="#fb923c" stroke-width="2"/>
    <text x="902" y="87" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#fb923c" letter-spacing="1.2">2027 REALITY</text>
  </svg>`;
  await sharp(Buffer.from(headerSvg)).composite([{ input: logoBuf, top: 52, left: 64 }]).png().toFile(path.join(OUT, "header.png"));

  // 1. Scene-specific subtle upper themed backdrops (composited softly above/behind top infographics!)
  const makeTopGlow = async (file, c1, c2, patternSvg) => {
    const base = `<defs>
      <radialGradient id="g1" cx="50%" cy="28%" r="60%"><stop offset="0%" stop-color="${c1}" stop-opacity="0.34"/><stop offset="100%" stop-color="${c1}" stop-opacity="0"/></radialGradient>
      <radialGradient id="g2" cx="85%" cy="15%" r="40%"><stop offset="0%" stop-color="${c2}" stop-opacity="0.22"/><stop offset="100%" stop-color="${c2}" stop-opacity="0"/></radialGradient>
      <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#050812" stop-opacity="0.2"/><stop offset="75%" stop-color="#050812" stop-opacity="0.9"/><stop offset="100%" stop-color="#050812" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="1080" height="720" fill="url(#g1)"/>
    <rect width="1080" height="720" fill="url(#g2)"/>
    ${patternSvg}`;
    await saveSvg(file, 1080, 720, base);
  };

  await makeTopGlow("bg_s1.png", "#f97316", "#10b981", `<path d="M0,520 L1080,520 M0,420 L1080,420 M0,320 L1080,320 M180,0 L180,680 M360,0 L360,680 M540,0 L540,680 M720,0 L720,680 M900,0 L900,680" stroke="rgba(255,255,255,0.045)" stroke-width="1.5"/>`);
  await makeTopGlow("bg_s2.png", "#06b6d4", "#f97316", `<circle cx="920" cy="210" r="190" fill="none" stroke="rgba(34,211,238,0.12)" stroke-width="2"/><circle cx="140" cy="360" r="140" fill="none" stroke="rgba(249,115,22,0.1)" stroke-width="2"/>`);
  await makeTopGlow("bg_s3.png", "#8b5cf6", "#f97316", `<path d="M80,260 H1000 M80,430 H1000" stroke="rgba(167,139,250,0.08)" stroke-width="2" stroke-dasharray="10 10"/>`);
  await makeTopGlow("bg_s4.png", "#f97316", "#ec4899", `<circle cx="540" cy="280" r="240" fill="none" stroke="rgba(249,115,22,0.15)" stroke-width="2.5"/>`);

  // 2. Scene 1: INSTANT HOOK — Animated Bar Chart Infographic (86% vs 23%)
  // Base panel with empty bar tracks
  await saveSvg(
    "s1_chart_base.png",
    952,
    438,
    `<rect x="0" y="0" width="952" height="438" rx="30" fill="rgba(7,12,26,0.92)" stroke="rgba(249,115,22,0.55)" stroke-width="2.5"/>
     <text x="44" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#fb923c" letter-spacing="1.6">PWC INDIA AI INDEX · DEC 2026</text>
     <text x="44" y="106" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#ffffff">AI Use vs Real AI Agents</text>

     <text x="44" y="176" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="800" fill="#34d399">Scaling AI Tools</text>
     <text x="908" y="176" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#34d399">86%</text>
     <rect x="44" y="196" width="864" height="44" rx="22" fill="rgba(255,255,255,0.1)"/>

     <text x="44" y="302" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="800" fill="#fb923c">AI Agents in Production</text>
     <text x="908" y="302" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#fb923c">23%</text>
     <rect x="44" y="322" width="864" height="44" rx="22" fill="rgba(255,255,255,0.1)"/>

     <text x="44" y="406" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#94a3b8">63% HUGE SKILL GAP = 2027 Ki Sabse Badi Opportunity!</text>`
  );
  // Active emerald bar fill (86% of 864 = 743px)
  await saveSvg("s1_bar86.png", 743, 44, `<defs><linearGradient id="g86" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#34d399"/></linearGradient></defs><rect width="743" height="44" rx="22" fill="url(#g86)"/>`);
  // Active orange bar fill (23% of 864 = 199px)
  await saveSvg("s1_bar23.png", 199, 44, `<defs><linearGradient id="g23" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ea580c"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs><rect width="199" height="44" rx="22" fill="url(#g23)"/>`);

  // 3. Scene 2: Enterprise Visual Rollout Cards (with real crisp vector brand icons!)
  const makeEntCard = async (file, color, badgeText, title, sub, iconSvg) => {
    await saveSvg(
      file,
      952,
      140,
      `<rect x="0" y="0" width="952" height="140" rx="24" fill="rgba(7,12,26,0.92)" stroke="${color}" stroke-opacity="0.72" stroke-width="2.5"/>
       <rect x="24" y="24" width="92" height="92" rx="22" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="2"/>
       ${iconSvg}
       <text x="142" y="48" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="${color}" letter-spacing="1.4">${esc(badgeText)}</text>
       <text x="142" y="90" font-family="Segoe UI, Arial, sans-serif" font-size="35" font-weight="900" fill="#ffffff">${esc(title)}</text>
       <text x="142" y="120" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="500" fill="#cbd5e1">${esc(sub)}</text>`
    );
  };
  await makeEntCard("s2_cog.png", "#f97316", "COGNIZANT · ORACLE · DEC 21", "Agentic Finance Suite", "Auto order-to-cash & strict controls", `<rect x="46" y="46" width="48" height="48" rx="10" fill="none" stroke="#fb923c" stroke-width="4"/><path d="M56 76 L66 64 L74 72 L84 56" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
  await makeEntCard("s2_tcs.png", "#22d3ee", "TCS · GARTNER 2026 · DEC 24", "AI Agent Orchestration", "Supply chain, design & production sync", `<circle cx="70" cy="52" r="9" fill="#22d3ee"/><circle cx="48" cy="86" r="9" fill="#22d3ee"/><circle cx="92" cy="86" r="9" fill="#22d3ee"/><path d="M70 61 L52 79 M70 61 L88 79 M57 86 H83" stroke="#67e8f9" stroke-width="3.5"/>`);
  await makeEntCard("s2_im.png", "#34d399", "INDIAMART · LIVE IN INDIA", "IM VANI: 1L Calls / Day", "Voice AI automating ~95% buyer chats", `<path d="M54 50 C54 44 86 44 86 50 L86 72 C86 84 70 92 70 92 C70 92 54 84 54 72 Z" fill="none" stroke="#34d399" stroke-width="4"/><path d="M62 66 H78 M70 58 V74" stroke="#6ee7b7" stroke-width="3.5" stroke-linecap="round"/>`);

  // 4. Scene 3: PRACTICAL 4-STEP AI AGENT WORKFLOW DIAGRAM (Lights up sequentially!)
  await saveSvg(
    "s3_header.png",
    952,
    92,
    `<rect x="0" y="0" width="952" height="92" rx="22" fill="rgba(7,12,26,0.92)" stroke="rgba(167,139,250,0.65)" stroke-width="2"/>
     <text x="36" y="42" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#c4b5fd" letter-spacing="1.4">CHATBOT VS REAL AI AGENT</text>
     <text x="36" y="76" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#e2e8f0">Chatbot = Sirf Reply  |  Agent = Poora Workflow ↓</text>`
  );
  const makeNode = async (file, color, stepNum, label, detail) => {
    await saveSvg(
      file,
      456,
      146,
      `<rect x="0" y="0" width="456" height="146" rx="24" fill="rgba(10,16,34,0.94)" stroke="${color}" stroke-width="3"/>
       <circle cx="48" cy="48" r="22" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2.5"/>
       <text x="48" y="56" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="${color}">${stepNum}</text>
       <text x="86" y="56" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="900" fill="#ffffff">${esc(label)}</text>
       <text x="28" y="106" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="500" fill="#cbd5e1">${esc(detail)}</text>`
    );
  };
  await makeNode("s3_n1.png", "#38bdf8", "1", "TRIGGER", "Naya blog / email / lead aaya");
  await makeNode("s3_n2.png", "#a78bfa", "2", "AI DRAFT", "Script, image & copy ready");
  await makeNode("s3_n3.png", "#fbbf24", "3", "APPROVAL", "Telegram par 1-tap human check");
  await makeNode("s3_n4.png", "#34d399", "4", "EXECUTE!", "Auto-publish & report sent");

  // 5. Scene 4: REAL EBOOK COVER MOCKUP + CRYSTAL-CLEAR 2-STEP NEXT ACTION!
  const coverThumb = await sharp(EBOOK_COVER).resize(340, 192, { fit: "cover" }).png().toBuffer();
  const s4Base = `<svg xmlns="http://www.w3.org/2000/svg" width="952" height="436">
    <defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#ea580c"/></linearGradient></defs>
    <rect x="0" y="0" width="952" height="436" rx="30" fill="rgba(7,12,26,0.94)" stroke="#f97316" stroke-width="3"/>
    <text x="412" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#fb923c" letter-spacing="1.4">2027 PLAYBOOK · ₹199</text>
    <text x="412" y="114" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="900" fill="#ffffff">1,000 AI Prompts</text>
    <text x="412" y="156" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#cbd5e1">93-Page PDF · 10 Chapters</text>
    <text x="412" y="192" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="500" fill="#34d399">✓ ChatGPT · Claude · Gemini</text>

    <rect x="34" y="254" width="884" height="68" rx="18" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" stroke-width="2"/>
    <circle cx="80" cy="288" r="20" fill="#22d3ee"/>
    <text x="80" y="296" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#050812">1</text>
    <text x="118" y="298" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="800" fill="#67e8f9">Link in Bio → aimasterblog.in (Free Guide)</text>

    <rect x="34" y="340" width="884" height="72" rx="18" fill="url(#cb)"/>
    <circle cx="142" cy="376" r="20" fill="#ffffff"/>
    <text x="142" y="384" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#ea580c">2</text>
    <text x="180" y="387" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="900" fill="#ffffff">Comment &quot;AI&quot; → ₹199 Playbook Link!</text>
  </svg>`;
  await sharp(Buffer.from(s4Base)).composite([{ input: coverThumb, top: 34, left: 34 }]).png().toFile(path.join(OUT, "s4_cta_card.png"));

  // 6. WORD-HIGHLIGHTED DYNAMIC SUBTITLES (8 crisp readable beats!)
  await saveCaption("cap_1a.png", [{ t: "India me " }, { t: "86% companies", c: "#34d399", b: true }, { t: " AI use kar rahi hain..." }], [], "#34d399");
  await saveCaption("cap_1b.png", [{ t: "Par asli " }, { t: "AI AGENTS", c: "#fb923c", b: true }, { t: " sirf " }, { t: "23%", c: "#fbbf24", b: true }, { t: " ke paas hain!" }], [], "#f97316");

  await saveCaption("cap_2a.png", [{ t: "Cognizant, TCS", c: "#22d3ee", b: true }, { t: " & " }, { t: "IndiaMART", c: "#34d399", b: true }], [{ t: "already live AI Agents chala rahe hain!" }], "#22d3ee");
  await saveCaption("cap_2b.png", [{ t: "Zyada tar teams abhi bhi" }], [{ t: "basic chatbot", c: "#fb923c", b: true }, { t: " tak hi ruki hain!" }], "#f97316");

  await saveCaption("cap_3a.png", [{ t: "Chatbot", c: "#94a3b8", b: true }, { t: " sirf sawal ka jawab deta hai..." }], [], "#94a3b8");
  await saveCaption("cap_3b.png", [{ t: "AI Agent: " }, { t: "Trigger → Draft → ", c: "#c4b5fd", b: true }, { t: "Approval", c: "#fbbf24", b: true }, { t: " → Done!", c: "#34d399", b: true }], [], "#a78bfa");

  await saveCaption("cap_4a.png", [{ t: "Free Guide padho: " }, { t: "aimasterblog.in", c: "#22d3ee", b: true }], [], "#22d3ee");
  await saveCaption("cap_4b.png", [{ t: "Comment " }, { t: "\"AI\"", c: "#fbbf24", b: true }, { t: " — ₹199 Playbook + " }, { t: "Follow!", c: "#fb923c", b: true }], [], "#f97316");

  // Save crisp blog cover crop preview if needed
  await sharp(BLOG_COVER).resize(1080, 1920, { fit: "cover" }).modulate({ brightness: 0.25 }).png().toFile(path.join(OUT, "hook_flash.png"));

  console.log("All v4 infographics, workflow nodes, real playbook card & highlighted captions ready!");
}

main().catch((e) => { console.error(e); process.exit(1); });
