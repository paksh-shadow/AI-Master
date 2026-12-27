import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const SLUG = "chatgpt-vs-claude-vs-gemini-india-pricing-2027";
const OUT = path.join(ROOT, "public", "social", SLUG);
const SRC_COVER = path.join(ROOT, "public", "blogs", `${SLUG}.jpg`);
const LOGO_PATH = path.join(ROOT, "public", "logo.svg");
fs.mkdirSync(OUT, { recursive: true });

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function defs() {
  return `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#05070f"/><stop offset="55%" stop-color="#0a1122"/><stop offset="100%" stop-color="#140c09"/>
    </linearGradient>
    <radialGradient id="gO" cx="50%" cy="18%" r="55%"><stop offset="0%" stop-color="#f97316" stop-opacity="0.24"/><stop offset="100%" stop-color="#f97316" stop-opacity="0"/></radialGradient>
    <radialGradient id="gG" cx="12%" cy="72%" r="42%"><stop offset="0%" stop-color="#10b981" stop-opacity="0.16"/><stop offset="100%" stop-color="#10b981" stop-opacity="0"/></radialGradient>
    <radialGradient id="gB" cx="90%" cy="72%" r="42%"><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.18"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/></radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#10b981"/><stop offset="50%" stop-color="#f97316"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient>
  </defs>`;
}

function header(W, badge, step = "") {
  return `
  <rect x="0" y="0" width="${W}" height="10" fill="url(#bar)"/>
  <text x="148" y="96" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#fff" letter-spacing="1.8">AI MASTER</text>
  <text x="148" y="122" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#94a3b8" letter-spacing="1">AIMASTERBLOG.IN · DEC 2026</text>
  ${step ? `<rect x="${W - 184}" y="68" width="116" height="44" rx="22" fill="rgba(249,115,22,0.18)" stroke="#fb923c" stroke-width="1.8"/><text x="${W - 126}" y="97" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#fb923c">${esc(step)}</text>` : ""}
  <rect x="72" y="168" width="${Math.max(260, badge.length * 14 + 54)}" height="44" rx="22" fill="rgba(249,115,22,0.16)" stroke="#fb923c" stroke-width="1.5"/>
  <text x="98" y="197" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="800" fill="#fb923c" letter-spacing="1.5">${esc(badge)}</text>`;
}

function footer(W, H, left, right, pct = null) {
  const y = H - 82;
  const bw = W - 144;
  return `
  ${pct !== null ? `<rect x="72" y="${y - 34}" width="${bw}" height="8" rx="4" fill="rgba(255,255,255,0.14)"/><rect x="72" y="${y - 34}" width="${Math.round(bw * pct / 100)}" height="8" rx="4" fill="url(#bar)"/>` : `<line x1="72" y1="${y - 28}" x2="${W - 72}" y2="${y - 28}" stroke="rgba(249,115,22,0.35)" stroke-width="2"/>`}
  <text x="72" y="${y + 18}" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="700" fill="#fb923c">${esc(left)}</text>
  <text x="${W - 72}" y="${y + 18}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#94a3b8">${esc(right)}</text>`;
}

function tierCard(x, y, w, h, color, brand, price, tag, perk1, perk2) {
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="rgba(10,16,32,0.88)" stroke="${color}" stroke-opacity="0.72" stroke-width="2.5"/>
  <rect x="${x}" y="${y}" width="12" height="${h}" rx="6" fill="${color}"/>
  <text x="${x + 36}" y="${y + 46}" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="${color}" letter-spacing="1.2">${esc(brand)}</text>
  <text x="${x + w - 34}" y="${y + 52}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="900" fill="#ffffff">${esc(price)}</text>
  <text x="${x + 36}" y="${y + 84}" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#94a3b8">${esc(tag)}</text>
  <text x="${x + 36}" y="${y + 124}" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#e2e8f0">✓ ${esc(perk1)}</text>
  <text x="${x + 36}" y="${y + 158}" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="400" fill="#cbd5e1">✓ ${esc(perk2)}</text>`;
}

async function render({ file, width, height, svg, useCoverBg = false, logoSize = 60, logoTop = 64, logoLeft = 72 }) {
  const logoBuf = await sharp(LOGO_PATH).resize(logoSize, logoSize).png().toBuffer();
  const base = useCoverBg
    ? sharp(SRC_COVER).resize(width, height, { fit: "cover", position: "center" }).modulate({ brightness: 0.42, saturation: 1.15 })
    : sharp({ create: { width, height, channels: 4, background: { r: 5, g: 7, b: 15, alpha: 1 } } });
  await base.composite([{ input: Buffer.from(svg), top: 0, left: 0 }, { input: logoBuf, top: logoTop, left: logoLeft }]).jpeg({ quality: 92 }).toFile(path.join(OUT, file));
  console.log(`Saved ${file}`);
}

async function main() {
  // 1. Facebook Photo Post (1200x630 — horizontal 3-pillar comparison!)
  await render({
    file: "fb-post.jpg", width: 1200, height: 630, useCoverBg: true, logoSize: 50, logoTop: 34, logoLeft: 52,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      ${defs()}
      <rect width="1200" height="630" fill="#05070f" fill-opacity="0.56"/>
      <rect x="0" y="0" width="1200" height="8" fill="url(#bar)"/>
      <text x="116" y="62" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="900" fill="#fff" letter-spacing="1.5">AI MASTER</text>
      <text x="116" y="84" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#94a3b8">AIMASTERBLOG.IN · DEC 2026 INDIA PRICING</text>

      <text x="600" y="168" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#fff">ChatGPT vs Claude vs Gemini</text>
      <text x="600" y="212" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" fill="#fb923c">India Price &amp; Free vs Paid Comparison (2027 Guide)</text>

      <rect x="52" y="248" width="348" height="260" rx="22" fill="rgba(7,12,26,0.88)" stroke="#10b981" stroke-width="2.5"/>
      <text x="226" y="294" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#34d399">CHATGPT</text>
      <text x="226" y="346" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#fff">₹399 / ₹1,999</text>
      <text x="226" y="388" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">Go (₹399) · Plus (₹1,999)</text>
      <text x="226" y="424" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#94a3b8">Best all-rounder &amp; voice</text>
      <text x="226" y="476" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#34d399">Free tier: ₹0</text>

      <rect x="426" y="236" width="348" height="272" rx="22" fill="rgba(16,12,22,0.92)" stroke="#f97316" stroke-width="3"/>
      <text x="600" y="286" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c">CLAUDE</text>
      <text x="600" y="340" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#fff">₹2,399 / mo</text>
      <text x="600" y="382" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">18% GST incl. (₹23,999/yr)</text>
      <text x="600" y="420" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#94a3b8">Best writing &amp; Claude Code</text>
      <text x="600" y="474" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#fb923c">Free tier: ₹0</text>

      <rect x="800" y="248" width="348" height="260" rx="22" fill="rgba(7,12,26,0.88)" stroke="#3b82f6" stroke-width="2.5"/>
      <text x="974" y="294" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#60a5fa">GOOGLE GEMINI</text>
      <text x="974" y="346" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#fff">₹399 / ₹1,950</text>
      <text x="974" y="388" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">AI Plus · AI Pro (5 TB!)</text>
      <text x="974" y="424" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#94a3b8">Storage + Gmail &amp; Docs</text>
      <text x="974" y="476" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#60a5fa">Free tier: ₹0 + 15 GB</text>

      <rect x="370" y="538" width="460" height="58" rx="29" fill="url(#bar)"/>
      <text x="600" y="575" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#fff">FULL BREAKDOWN: AIMASTERBLOG.IN</text>
    </svg>`,
  });

  // 2. Instagram Single Post (1080x1350)
  await render({
    file: "ig-single-post.jpg", width: 1080, height: 1350, useCoverBg: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">
      ${defs()}
      <rect width="1080" height="1350" fill="#05070f" fill-opacity="0.58"/>
      <rect width="1080" height="1350" fill="url(#gO)"/>
      ${header(1080, "INDIA PRICING · DEC 2026")}
      <text x="72" y="316" font-family="Segoe UI, Arial, sans-serif" font-size="74" font-weight="900" fill="#fff">KAUNSA AI</text>
      <text x="72" y="398" font-family="Segoe UI, Arial, sans-serif" font-size="74" font-weight="900" fill="#fb923c">PLAN BEST HAI?</text>
      <text x="72" y="454" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#cbd5e1">Real INR rates — payment se pehle save karo!</text>

      ${tierCard(72, 502, 936, 186, "#10b981", "OPENAI · CHATGPT", "₹399 – ₹1,999", "Free ₹0 · Go ₹399 · Plus ₹1,999/mo", "Best all-rounder, Voice & Custom GPTs", "Higher image & file limits on Go")}
      ${tierCard(72, 718, 936, 186, "#f97316", "ANTHROPIC · CLAUDE", "₹2,399 / mo", "Free ₹0 · Pro ₹2,399/mo (18% GST incl.)", "Best long-form writing & Claude Code", "Annual ₹23,999/yr (~₹2,000/mo)")}
      ${tierCard(72, 934, 936, 186, "#3b82f6", "GOOGLE · GEMINI", "₹399 – ₹1,950", "Free ₹0 · AI Plus ₹399 · AI Pro ₹1,950/mo", "AI Pro includes MASSIVE 5 TB storage!", "Deep Gmail, Docs & Sheets integration")}

      <rect x="72" y="1148" width="936" height="72" rx="18" fill="rgba(249,115,22,0.16)" stroke="#fb923c" stroke-width="1.8"/>
      <text x="540" y="1193" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fdba74">Full guide: aimasterblog.in · 1,000 Prompts: ₹199</text>
      ${footer(1080, 1350, "Save before buying!", "@ai_masterblog")}
    </svg>`,
  });

  // 3. Instagram 4-Slide Carousel (1080x1350 x 4)
  await render({
    file: "ig-slide-1.jpg", width: 1080, height: 1350, useCoverBg: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">
      ${defs()}<rect width="1080" height="1350" fill="#05070f" fill-opacity="0.54"/>
      ${header(1080, "DEC 2026 INDIA GUIDE", "1 / 4")}
      <text x="72" y="348" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#fff">₹0 VS ₹399</text>
      <text x="72" y="446" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="900" fill="#fb923c">VS ₹2,399</text>
      <text x="72" y="520" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="600" fill="#e2e8f0">ChatGPT · Claude · Gemini India Pricing</text>
      <text x="72" y="566" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#cbd5e1">Galat subscription par paise waste mat karo.</text>
      ${tierCard(72, 622, 936, 174, "#10b981", "CHATGPT", "From ₹399", "Free ₹0 · Go ₹399 · Plus ₹1,999", "Best all-rounder + Voice mode", "UPI & local INR checkout")}
      ${tierCard(72, 822, 936, 174, "#f97316", "CLAUDE", "₹2,399/mo", "18% GST Included", "Best writing & Claude Code", "₹23,999/yr annual savings")}
      ${tierCard(72, 1022, 936, 174, "#3b82f6", "GEMINI", "From ₹399", "AI Plus ₹399 · AI Pro ₹1,950", "5 TB Google One storage included", "Gmail, Docs & Sheets built-in")}
      ${footer(1080, 1350, "Swipe for ₹399 vs Pro →", "@ai_masterblog", 25)}
    </svg>`,
  });

  await render({
    file: "ig-slide-2.jpg", width: 1080, height: 1350,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">
      ${defs()}<rect width="1080" height="1350" fill="url(#bg)"/><rect width="1080" height="1350" fill="url(#gG)"/><rect width="1080" height="1350" fill="url(#gB)"/>
      ${header(1080, "BUDGET BATTLE · ₹399/MO", "2 / 4")}
      <text x="72" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#fff">₹399 MEIN</text>
      <text x="72" y="420" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#34d399">KAUN JEETA?</text>
      <text x="72" y="482" font-family="Segoe UI, Arial, sans-serif" font-size="29" fill="#cbd5e1">Students aur budget users ke liye exact fight:</text>
      ${tierCard(72, 548, 936, 212, "#10b981", "CHATGPT GO", "₹399 / mo", "OpenAI Budget Tier (India)", "Higher chat caps vs Free tier", "More image gen & file uploads")}
      ${tierCard(72, 794, 936, 212, "#3b82f6", "GOOGLE AI PLUS", "₹399 / mo", "Bundled with Google One", "200–400 GB cloud storage INCLUDED!", "Basic Gmail & Docs AI tools")}
      <rect x="72" y="1050" width="936" height="140" rx="24" fill="rgba(249,115,22,0.14)" stroke="#fb923c" stroke-width="2.5"/>
      <text x="114" y="1108" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fb923c">VERDICT</text>
      <text x="114" y="1154" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="800" fill="#fff">Storage chahiye → Gemini · Chat/Img → ChatGPT Go</text>
      ${footer(1080, 1350, "Next: Pro Tier Fight →", "@ai_masterblog", 50)}
    </svg>`,
  });

  await render({
    file: "ig-slide-3.jpg", width: 1080, height: 1350,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">
      ${defs()}<rect width="1080" height="1350" fill="url(#bg)"/><rect width="1080" height="1350" fill="url(#gO)"/>
      ${header(1080, "PRO TIER SHOWDOWN", "3 / 4")}
      <text x="72" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#fff">₹1,950 – ₹2,399</text>
      <text x="72" y="416" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#fb923c">ASLI FARAK</text>
      ${tierCard(72, 476, 936, 198, "#10b981", "CHATGPT PLUS", "₹1,999 / mo", "All-Rounder Powerhouse", "Deep Research, Codex & Custom GPTs", "Strong voice & daily workflow flexibility")}
      ${tierCard(72, 704, 936, 198, "#f97316", "CLAUDE PRO", "₹2,399 / mo", "18% GST Incl. · ₹23,999/yr option", "Top writing nuance & Artifacts UI", "Claude Code for heavy dev workflows")}
      ${tierCard(72, 932, 936, 198, "#3b82f6", "GOOGLE AI PRO", "₹1,950 / mo", "Ecosystem & Storage King", "5 TB Google One storage INCLUDED!", "Native Gmail, Docs, Sheets & Deep Research")}
      <text x="540" y="1186" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#94a3b8">Tip: Annual billing se pehle 1 month monthly try karo!</text>
      ${footer(1080, 1350, "Next: Your Exact Pick →", "@ai_masterblog", 75)}
    </svg>`,
  });

  await render({
    file: "ig-slide-4.jpg", width: 1080, height: 1350,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350">
      ${defs()}<rect width="1080" height="1350" fill="url(#bg)"/><rect width="1080" height="1350" fill="url(#gO)"/><rect width="1080" height="1350" fill="url(#gB)"/>
      ${header(1080, "QUICK DECISION GUIDE", "4 / 4")}
      <text x="72" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="80" font-weight="900" fill="#fff">AAPKE LIYE</text>
      <text x="72" y="418" font-family="Segoe UI, Arial, sans-serif" font-size="80" font-weight="900" fill="#fb923c">BEST PICK?</text>
      ${tierCard(72, 480, 936, 168, "#34d399", "STUDENTS & BEGINNERS", "₹0 Free", "Start with smart prompting", "Teeno free accounts use karo!", "Check SheerID student offers first")}
      ${tierCard(72, 672, 936, 168, "#f97316", "WRITERS & DEVELOPERS", "Claude Pro", "₹2,399/mo GST included", "Best Hinglish/English & coding output", "Pair with free Gemini Helium API")}
      ${tierCard(72, 864, 936, 168, "#3b82f6", "SMALL BUSINESS / TEAMS", "AI Plus / Pro", "₹399 or ₹1,950/mo", "Storage + Gmail + Sheets in one bill", "Zero juggling multiple subscriptions")}
      <rect x="72" y="1068" width="936" height="150" rx="28" fill="url(#bar)"/>
      <text x="540" y="1126" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="800" fill="#fff">FULL GUIDE: aimasterblog.in</text>
      <text x="540" y="1174" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="700" fill="#fff7ed">1,000 AI Prompts Playbook → aimasterblog.in/prompts (₹199)</text>
      ${footer(1080, 1350, "Save & Share with friends!", "@ai_masterblog", 100)}
    </svg>`,
  });

  // 4. Pinterest Tall Vertical Pin (1000x1500 — pure scroll-stopping infographic!)
  await render({
    file: "pin-main.jpg", width: 1000, height: 1500, useCoverBg: true,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500">
      ${defs()}<rect width="1000" height="1500" fill="#05070f" fill-opacity="0.6"/>
      ${header(1000, "DEC 2026 INDIA PRICE CHART")}
      <text x="72" y="328" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#fff">ChatGPT vs</text>
      <text x="72" y="416" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#fb923c">Claude vs Gemini</text>
      <text x="72" y="476" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="600" fill="#e2e8f0">India INR Pricing &amp; Honest Verdict (2027)</text>

      ${tierCard(72, 536, 856, 200, "#10b981", "OPENAI · CHATGPT", "₹399 / ₹1,999", "Free ₹0 · Go ₹399 · Plus ₹1,999/mo", "Best all-rounder + Voice + Custom GPTs", "UPI & local INR checkout supported")}
      ${tierCard(72, 768, 856, 200, "#f97316", "ANTHROPIC · CLAUDE", "₹2,399 / mo", "Free ₹0 · Pro ₹2,399 (18% GST incl.)", "Best long-form writing & Claude Code", "Annual ₹23,999/yr (~₹2,000/mo)")}
      ${tierCard(72, 1000, 856, 200, "#3b82f6", "GOOGLE · GEMINI", "₹399 / ₹1,950", "Free ₹0 · AI Plus ₹399 · AI Pro ₹1,950", "5 TB Google One storage included!", "Native Gmail, Docs & Sheets AI")}

      <rect x="72" y="1244" width="856" height="122" rx="28" fill="url(#bar)"/>
      <text x="500" y="1298" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="900" fill="#fff">READ FULL GUIDE &amp; FAQ →</text>
      <text x="500" y="1338" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" fill="#fff7ed">aimasterblog.in · 1,000 Prompts (₹199)</text>
      ${footer(1000, 1500, "Save for later!", "aimasterblog.in")}
    </svg>`,
  });

  console.log("\nAll agency-grade graphics ready!");
}

main().catch((e) => { console.error(e); process.exit(1); });
