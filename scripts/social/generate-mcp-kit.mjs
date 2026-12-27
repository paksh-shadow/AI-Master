import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = "C:\\Users\\Heman\\ai-blog";
const SLUG = "model-context-protocol-mcp-explained-2027";
const OUT = path.join(ROOT, "public", "social", SLUG);
const COVER = path.join(ROOT, "public", "blogs", `${SLUG}.jpg`);
const LOGO = path.join(ROOT, "public", "logo.svg");

fs.mkdirSync(OUT, { recursive: true });

async function bg(w, h, dark = 0.72) {
  const base = await sharp(COVER).resize(w, h, { fit: "cover" }).blur(1.5).toBuffer();
  const veil = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#05070f" stop-opacity="${Math.min(0.95, dark + 0.14)}"/>
          <stop offset="50%" stop-color="#05070f" stop-opacity="${dark}"/>
          <stop offset="100%" stop-color="#05070f" stop-opacity="0.96"/>
        </linearGradient>
        <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#10b981"/>
          <stop offset="33%" stop-color="#22d3ee"/>
          <stop offset="66%" stop-color="#a78bfa"/>
          <stop offset="100%" stop-color="#f97316"/>
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
      <rect width="${w}" height="8" fill="url(#bar)"/>
    </svg>`
  );
  return sharp(base).composite([{ input: veil }]).png().toBuffer();
}

async function headerSvg(w, badgeText) {
  const logoBuf = await sharp(LOGO).resize(52, 52).png().toBuffer();
  const bx = w - 188;
  return {
    svg: Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="120">
        <text x="128" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="900" fill="#ffffff" letter-spacing="1.6">AI MASTER</text>
        <text x="128" y="90" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="600" fill="#94a3b8" letter-spacing="1.1">AIMASTERBLOG.IN · GLOBAL GUIDE</text>
        ${badgeText ? `<rect x="${bx}" y="42" width="128" height="42" rx="21" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="1.8"/><text x="${bx + 64}" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#67e8f9">${badgeText}</text>` : ""}
      </svg>`
    ),
    logoBuf,
  };
}

function pill(x, y, text, color = "#22d3ee") {
  const w = Math.max(190, text.length * 11 + 42);
  return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="20" fill="rgba(5,7,15,0.68)" stroke="${color}" stroke-width="1.6"/>
  <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="${color}" letter-spacing="1.3">${text}</text>`;
}

function card(x, y, w, h, color, tag, title, line1, line2 = "", rightText = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="rgba(8,13,26,0.9)" stroke="${color}" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="8" height="${h}" rx="4" fill="${color}"/>
  <text x="${x + 30}" y="${y + 42}" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="800" fill="${color}" letter-spacing="1">${tag}</text>
  ${rightText ? `<text x="${x + w - 26}" y="${y + 46}" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="900" fill="#ffffff">${rightText}</text>` : ""}
  <text x="${x + 30}" y="${y + 82}" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="900" fill="#f8fafc">${title}</text>
  <text x="${x + 30}" y="${y + 116}" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#cbd5e1">${line1}</text>
  ${line2 ? `<text x="${x + 30}" y="${y + 146}" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#94a3b8">${line2}</text>` : ""}`;
}

function progressBar(y, w, frac) {
  const pw = w - 128;
  return `<rect x="64" y="${y}" width="${pw}" height="6" rx="3" fill="rgba(255,255,255,0.14)"/>
  <defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#10b981"/><stop offset="50%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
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
    ${pill(64, 178, "2027 DEVELOPER GUIDE", "#22d3ee")}
    <text x="64" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#ffffff">WHAT IS</text>
    <text x="64" y="380" font-family="Segoe UI, Arial, sans-serif" font-size="78" font-weight="900" fill="#22d3ee">MCP?</text>
    <text x="64" y="438" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#f8fafc">The “USB-C for AI” Connecting Agents to Real Tools</text>
    <text x="64" y="482" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#94a3b8">Build one server. Plug it into Claude, Cursor &amp; VS Code.</text>

    ${card(64, 536, 952, 168, "#10b981", "PRIMITIVE 01", "Resources (Read-Only Context)", "Files, database schemas, docs &amp; GET-style data.", "Fed safely into model context without side effects.", "READ")}
    ${card(64, 728, 952, 168, "#22d3ee", "PRIMITIVE 02", "Tools (Executable Actions)", "SQL queries, tickets, API calls &amp; CI actions.", "Validated schemas + human approval boundaries.", "ACT")}
    ${card(64, 920, 952, 168, "#a78bfa", "PRIMITIVE 03", "Prompts (Reusable Templates)", "Standardize team workflows across every AI client.", "One shared recipe instead of messy copy-paste.", "REUSE")}

    <rect x="64" y="1126" width="952" height="84" rx="18" fill="rgba(249,115,22,0.16)" stroke="#f97316" stroke-width="2"/>
    <text x="540" y="1177" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#fdba74">Full Guide + FastMCP Code: aimasterblog.in</text>

    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#22d3ee">Save for your next build</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `);

  // 2. IG Carousel Slide 1/4
  await saveJpg("ig-slide-1.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "SWIPE TO LEARN MCP", "#22d3ee")}
    <text x="64" y="302" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#ffffff">STOP WRITING</text>
    <text x="64" y="390" font-family="Segoe UI, Arial, sans-serif" font-size="82" font-weight="900" fill="#f97316">50 CONNECTORS</text>
    <text x="64" y="452" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="700" fill="#f8fafc">Model Context Protocol (MCP) in 4 Slides</text>
    <text x="64" y="494" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#94a3b8">How modern AI agents plug into databases, APIs &amp; files.</text>

    <rect x="64" y="556" width="460" height="260" rx="22" fill="rgba(239,68,68,0.12)" stroke="#f87171" stroke-width="2"/>
    <text x="98" y="612" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#f87171">BEFORE MCP</text>
    <text x="98" y="688" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#ffffff">N × M</text>
    <text x="98" y="736" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#cbd5e1">5 models × 10 internal tools</text>
    <text x="98" y="772" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="700" fill="#fca5a5">= 50 custom glue integrations</text>

    <rect x="556" y="556" width="460" height="260" rx="22" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
    <text x="590" y="612" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#34d399">WITH MCP</text>
    <text x="590" y="688" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#ffffff">1 Standard</text>
    <text x="590" y="736" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#cbd5e1">Build 1 MCP server per tool.</text>
    <text x="590" y="772" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="700" fill="#6ee7b7">Works across compatible AI clients</text>

    <rect x="64" y="862" width="952" height="220" rx="22" fill="rgba(8,13,26,0.9)" stroke="#22d3ee" stroke-width="2"/>
    <text x="102" y="918" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#22d3ee">HOW THE STACK FITS TOGETHER (JSON-RPC 2.0)</text>
    <rect x="102" y="954" width="248" height="86" rx="14" fill="rgba(34,211,238,0.15)" stroke="#22d3ee" stroke-width="1.6"/>
    <text x="226" y="994" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#ffffff">AI Host</text>
    <text x="226" y="1022" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#cbd5e1">Cursor / Claude Code</text>
    <text x="380" y="1006" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#67e8f9">→</text>
    <rect x="410" y="954" width="248" height="86" rx="14" fill="rgba(167,139,250,0.15)" stroke="#a78bfa" stroke-width="1.6"/>
    <text x="534" y="994" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#ffffff">MCP Client</text>
    <text x="534" y="1022" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#cbd5e1">Permissions &amp; Sync</text>
    <text x="688" y="1006" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#67e8f9">→</text>
    <rect x="718" y="954" width="260" height="86" rx="14" fill="rgba(249,115,22,0.16)" stroke="#f97316" stroke-width="1.6"/>
    <text x="848" y="994" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#ffffff">MCP Server</text>
    <text x="848" y="1022" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#cbd5e1">DB / API / Local Files</text>

    ${progressBar(1208, 1080, 0.25)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#f97316">Swipe for the 3 Primitives →</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "1 / 4");

  // 3. IG Carousel Slide 2/4 — 3 Primitives
  await saveJpg("ig-slide-2.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "CORE ARCHITECTURE", "#10b981")}
    <text x="64" y="292" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#ffffff">THE 3 MCP</text>
    <text x="64" y="368" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#10b981">PRIMITIVES</text>
    <text x="64" y="424" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#cbd5e1">Every MCP server exposes capabilities in 3 clean ways:</text>

    ${card(64, 480, 952, 186, "#10b981", "01 · RESOURCES", "Read-Only Context", "Files, DB schemas, docs &amp; GET API payloads.", "Best for grounding answers without side effects.", "CONTEXT")}
    ${card(64, 694, 952, 186, "#22d3ee", "02 · TOOLS", "Executable Functions", "Run SELECT queries, search logs, open tickets.", "Validated JSON schema + explicit user approval.", "ACTION")}
    ${card(64, 908, 952, 186, "#a78bfa", "03 · PROMPTS", "Reusable Templates", "Team SOPs like review_pull_request or status emails.", "Shared directly from the server to every AI client.", "WORKFLOW")}

    ${progressBar(1208, 1080, 0.5)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#22d3ee">Next: stdio vs Streamable HTTP →</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "2 / 4");

  // 4. IG Carousel Slide 3/4 — stdio vs Streamable HTTP
  await saveJpg("ig-slide-3.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "TRANSPORT MODES", "#a78bfa")}
    <text x="64" y="292" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="900" fill="#ffffff">stdio vs</text>
    <text x="64" y="366" font-family="Segoe UI, Arial, sans-serif" font-size="60" font-weight="900" fill="#a78bfa">Streamable HTTP</text>
    <text x="64" y="422" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#cbd5e1">Same tool definitions. Local or enterprise scale.</text>

    ${card(64, 482, 952, 232, "#22d3ee", "LOCAL DEVELOPMENT · STDIO", "Subprocess Over stdin / stdout", "✓ Ultra-low latency, zero open network ports", "✓ Debug logs stay cleanly on stderr", "LOCAL")}
    <text x="94" y="692" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#67e8f9">Best for: Cursor, Claude Code, local files &amp; prototypes</text>

    ${card(64, 744, 952, 232, "#f97316", "TEAM &amp; CLOUD · STREAMABLE HTTP", "Independent Multi-Client Service", "✓ Replaces older legacy HTTP + SSE transport", "✓ Supports OAuth, rate limits &amp; audit logging", "CLOUD")}
    <text x="94" y="954" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#fdba74">Best for: Shared SaaS tools, remote &amp; enterprise agents</text>

    <rect x="64" y="1010" width="952" height="106" rx="18" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.8"/>
    <text x="540" y="1054" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#34d399">GOLDEN RULE</text>
    <text x="540" y="1090" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#f8fafc">Prototype with stdio. Move to Streamable HTTP when sharing.</text>

    ${progressBar(1208, 1080, 0.75)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#f97316">Next: Security Checklist →</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "3 / 4");

  // 5. IG Carousel Slide 4/4 — Security + CTA
  await saveJpg("ig-slide-4.jpg", 1080, 1350, 0.72, `
    ${pill(64, 178, "PRODUCTION CHECKLIST", "#f97316")}
    <text x="64" y="290" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="900" fill="#ffffff">5 RULES BEFORE</text>
    <text x="64" y="362" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="900" fill="#f97316">SHIPPING MCP</text>

    <rect x="64" y="424" width="952" height="516" rx="22" fill="rgba(8,13,26,0.92)" stroke="rgba(255,255,255,0.14)" stroke-width="1.8"/>
    ${[
      ["1", "#10b981", "Read-only credentials by default", "Use SELECT-only DB roles; isolate write tools."],
      ["2", "#22d3ee", "Human-in-the-loop approval", "Pause before emails, payments, or prod writes."],
      ["3", "#a78bfa", "Validate every input server-side", "Block path traversal &amp; parameterize all SQL."],
      ["4", "#f97316", "Guard against prompt injection", "Never let untrusted PDFs trigger privileged tools."],
      ["5", "#f87171", "Log calls &amp; cap agent loops", "Track args, latency, timeouts &amp; session limits."],
    ].map(([n, c, t, s], i) => {
      const yy = 478 + i * 94;
      return `<circle cx="116" cy="${yy}" r="22" fill="${c}"/>
      <text x="116" y="${yy + 8}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#05070f">${n}</text>
      <text x="160" y="${yy - 4}" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="800" fill="#f8fafc">${t}</text>
      <text x="160" y="${yy + 26}" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#94a3b8">${s}</text>`;
    }).join("")}

    <defs><linearGradient id="cta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#10b981"/><stop offset="50%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs>
    <rect x="64" y="982" width="952" height="148" rx="22" fill="url(#cta)"/>
    <text x="540" y="1044" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900" fill="#05070f">READ FULL GUIDE + FASTMCP CODE</text>
    <text x="540" y="1088" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="800" fill="#0f172a">aimasterblog.in  ·  Free 1-Page Starter Kit PDF</text>

    ${progressBar(1208, 1080, 1.0)}
    <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#34d399">Save &amp; share with a dev friend!</text>
    <text x="1016" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#cbd5e1">@ai_masterblog</text>
  `, "4 / 4");

  // 6. Pinterest Pin (1000x1500)
  await saveJpg("pin-main.jpg", 1000, 1500, 0.72, `
    ${pill(60, 174, "2027 AI ENGINEERING CHEAT SHEET", "#22d3ee")}
    <text x="60" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#ffffff">Model Context</text>
    <text x="60" y="370" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="900" fill="#22d3ee">Protocol (MCP)</text>
    <text x="60" y="428" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#f8fafc">The “USB-C for AI” Explained Simply</text>
    <text x="60" y="468" font-family="Segoe UI, Arial, sans-serif" font-size="21" fill="#94a3b8">Connect Claude, Cursor &amp; agents to real tools safely.</text>

    ${card(60, 520, 880, 166, "#10b981", "01 · RESOURCES", "Read-Only Context", "Files, DB schemas &amp; documentation.", "Ground answers with zero side effects.", "READ")}
    ${card(60, 710, 880, 166, "#22d3ee", "02 · TOOLS", "Executable Functions", "SQL queries, tickets, APIs &amp; workflows.", "Typed schemas + explicit approvals.", "ACT")}
    ${card(60, 900, 880, 166, "#a78bfa", "03 · PROMPTS", "Reusable SOP Templates", "Share team workflows across AI clients.", "Eliminate repetitive prompt copy-paste.", "REUSE")}
    ${card(60, 1090, 880, 166, "#f97316", "TRANSPORTS", "stdio vs Streamable HTTP", "stdio: local dev, zero open ports.", "Streamable HTTP: cloud, OAuth &amp; scale.", "SCALE")}

    <defs><linearGradient id="pcta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#10b981"/><stop offset="50%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
    <rect x="60" y="1294" width="880" height="110" rx="22" fill="url(#pcta)"/>
    <text x="500" y="1346" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#05070f">FULL GUIDE + FASTMCP PYTHON CODE →</text>
    <text x="500" y="1380" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#0f172a">aimasterblog.in · Free Starter Kit PDF</text>

    <text x="60" y="1454" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#f97316">Save for later!</text>
    <text x="940" y="1454" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#cbd5e1">aimasterblog.in</text>
  `);

  // 7. Facebook Post (1200x630)
  await saveJpg("fb-post.jpg", 1200, 630, 0.72, `
    <text x="600" y="198" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="900" fill="#ffffff">Model Context Protocol (MCP)</text>
    <text x="600" y="246" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="700" fill="#22d3ee">The “USB-C for AI” — Connect Agents to Real Tools (2027 Guide)</text>

    <rect x="64" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#10b981" stroke-width="2.2"/>
    <text x="232" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#34d399">3 PRIMITIVES</text>
    <text x="232" y="378" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="900" fill="#ffffff">Resources · Tools</text>
    <text x="232" y="420" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="700" fill="#cbd5e1">&amp; Reusable Prompts</text>
    <text x="232" y="466" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#6ee7b7">JSON-RPC 2.0 Standard</text>

    <rect x="432" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#22d3ee" stroke-width="2.2"/>
    <text x="600" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#67e8f9">TRANSPORTS</text>
    <text x="600" y="378" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="900" fill="#ffffff">stdio &amp; HTTP</text>
    <text x="600" y="420" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="700" fill="#cbd5e1">Local Dev → Cloud Scale</text>
    <text x="600" y="466" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#7dd3fc">Streamable HTTP Spec</text>

    <rect x="800" y="284" width="336" height="218" rx="18" fill="rgba(8,13,26,0.9)" stroke="#f97316" stroke-width="2.2"/>
    <text x="968" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#fb923c">HANDS-ON</text>
    <text x="968" y="378" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="900" fill="#ffffff">FastMCP Code</text>
    <text x="968" y="420" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="700" fill="#cbd5e1">Cursor &amp; Claude Setup</text>
    <text x="968" y="466" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="18" fill="#fdba74">5-Point Security Checklist</text>

    <defs><linearGradient id="fcta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#10b981"/><stop offset="50%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs>
    <rect x="330" y="534" width="540" height="58" rx="29" fill="url(#fcta)"/>
    <text x="600" y="572" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="900" fill="#05070f">READ FULL GUIDE: AIMASTERBLOG.IN</text>
  `);
}

main().catch((e) => { console.error(e); process.exit(1); });
