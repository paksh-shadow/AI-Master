import fs from "fs";
import path from "path";
import matter from "gray-matter";
import sharp from "sharp";

const ROOT = process.cwd();
const BLOGS_DIR = path.join(ROOT, "content", "blogs");
const PUB_BLOGS = path.join(ROOT, "public", "blogs");

fs.mkdirSync(PUB_BLOGS, { recursive: true });

const PALETTE = {
  "AI Tools":       { c1: "#f97316", c2: "#ef4444", bg2: "#1a0d08", motif: "grid" },
  "Tutorials":      { c1: "#06b6d4", c2: "#3b82f6", bg2: "#061522", motif: "waves" },
  "AI Agents":      { c1: "#ec4899", c2: "#a855f7", bg2: "#18081a", motif: "nodes" },
  "Cyber Security": { c1: "#f43f5e", c2: "#dc2626", bg2: "#1a060b", motif: "hex" },
  "Deep Dive":      { c1: "#8b5cf6", c2: "#38bdf8", bg2: "#0d0920", motif: "rings" },
  "AI Business":    { c1: "#f59e0b", c2: "#f97316", bg2: "#1a1106", motif: "bars" },
  "Education":      { c1: "#10b981", c2: "#06b6d4", bg2: "#061813", motif: "nodes" },
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapTitle(title, maxChars = 30, maxLines = 3) {
  const words = String(title || "").trim().split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + " " + w).length <= maxChars) {
      cur += " " + w;
    } else {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (lines.length < maxLines && cur) {
    const usedCount = lines.join(" ").split(/\s+/).filter(Boolean).length;
    const remaining = words.slice(usedCount).join(" ");
    if (remaining.length > maxChars + 6) {
      lines.push(remaining.slice(0, maxChars + 3).replace(/\s+\S*$/, "") + "...");
    } else {
      lines.push(remaining);
    }
  }
  return lines.filter(Boolean).slice(0, maxLines);
}

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function buildMotif(motif, c1, c2, seed) {
  const cx = 985 + (seed % 40) - 20;
  const cy = 315 + ((seed >> 4) % 40) - 20;

  if (motif === "rings") {
    return `
      <circle cx="${cx}" cy="${cy}" r="220" fill="none" stroke="${c1}" stroke-opacity="0.22" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="160" fill="none" stroke="${c2}" stroke-opacity="0.32" stroke-width="2" stroke-dasharray="10 10"/>
      <circle cx="${cx}" cy="${cy}" r="102" fill="none" stroke="${c1}" stroke-opacity="0.55" stroke-width="2.5"/>
      <circle cx="${cx}" cy="${cy}" r="42" fill="${c1}" fill-opacity="0.28"/>
      <circle cx="${cx}" cy="${cy}" r="12" fill="${c2}"/>
      <line x1="${cx - 250}" y1="${cy}" x2="${cx + 250}" y2="${cy}" stroke="${c1}" stroke-opacity="0.14"/>
      <line x1="${cx}" y1="${cy - 250}" x2="${cx}" y2="${cy + 250}" stroke="${c2}" stroke-opacity="0.14"/>`;
  }
  if (motif === "hex") {
    const pts = (r) =>
      [0, 1, 2, 3, 4, 5]
        .map((k) => {
          const a = (Math.PI / 3) * k - Math.PI / 2;
          return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
        })
        .join(" ");
    return `
      <polygon points="${pts(210)}" fill="none" stroke="${c1}" stroke-opacity="0.22" stroke-width="2"/>
      <polygon points="${pts(150)}" fill="${c1}" fill-opacity="0.06" stroke="${c2}" stroke-opacity="0.4" stroke-width="2.5"/>
      <polygon points="${pts(92)}" fill="${c2}" fill-opacity="0.16" stroke="${c1}" stroke-opacity="0.7" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="18" fill="${c1}"/>`;
  }
  if (motif === "bars") {
    const hs = [110, 165, 225, 285, 340];
    return hs
      .map((h, i) => {
        const x = 840 + i * 64;
        const y = 470 - h;
        const op = (0.18 + i * 0.12).toFixed(2);
        return `<rect x="${x}" y="${y}" width="38" height="${h}" rx="10" fill="url(#accentGrad)" fill-opacity="${op}" stroke="${c1}" stroke-opacity="0.35"/>`;
      })
      .join("\n");
  }
  if (motif === "waves") {
    return [0, 1, 2, 3, 4]
      .map((i) => {
        const dy = i * 42 - 80;
        const op = (0.15 + i * 0.08).toFixed(2);
        return `<path d="M 730 ${310 + dy} Q 880 ${180 + dy}, 990 ${310 + dy} T 1240 ${310 + dy}" fill="none" stroke="${i % 2 === 0 ? c1 : c2}" stroke-opacity="${op}" stroke-width="3"/>`;
      })
      .join("\n");
  }
  if (motif === "grid") {
    let items = "";
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const x = 810 + c * 74;
        const y = 140 + r * 74;
        const active = (r + c + seed) % 3 === 0;
        items += `<rect x="${x}" y="${y}" width="50" height="50" rx="12" fill="${active ? c1 : "#fff"}" fill-opacity="${active ? "0.24" : "0.04"}" stroke="${active ? c1 : "#fff"}" stroke-opacity="${active ? "0.55" : "0.1"}"/>`;
      }
    }
    return items;
  }
  // nodes (default)
  const nodes = [
    [830, 180], [970, 120], [1120, 200],
    [870, 320], [1020, 300], [1150, 370],
    [840, 460], [990, 470], [1110, 500],
  ];
  const edges = [
    [0, 1], [1, 2], [0, 3], [1, 4], [2, 5],
    [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8], [1, 3], [2, 4],
  ];
  const lines = edges
    .map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="${c1}" stroke-opacity="0.28" stroke-width="2"/>`)
    .join("");
  const dots = nodes
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 4 ? 22 : 11}" fill="${i % 2 === 0 ? c1 : c2}" fill-opacity="${i === 4 ? 0.9 : 0.65}"/>${i === 4 ? `<circle cx="${x}" cy="${y}" r="42" fill="none" stroke="${c1}" stroke-opacity="0.45" stroke-width="2"/>` : ""}`)
    .join("");
  return lines + dots;
}

function buildCoverSvg({ slug, title, category, readTime }) {
  const pal = PALETTE[category] || PALETTE["AI Tools"];
  const seed = hashSeed(slug);
  const lines = wrapTitle(title, 28, 3);
  const fontSize = lines.length >= 3 ? 52 : 58;
  const lineHeight = fontSize * 1.18;
  const startY = lines.length === 1 ? 315 : lines.length === 2 ? 275 : 242;

  const titleMarkup = lines
    .map((line, i) => {
      const color = i === lines.length - 1 && lines.length > 1 ? pal.c1 : "#ffffff";
      return `<text x="72" y="${startY + i * lineHeight}" font-family="Segoe UI, Arial, sans-serif" font-size="${fontSize}" font-weight="800" fill="${color}" letter-spacing="-0.5">${esc(line)}</text>`;
    })
    .join("\n");

  const motifMarkup = buildMotif(pal.motif, pal.c1, pal.c2, seed);
  const badgeLabel = category.toUpperCase();
  const badgeWidth = Math.max(150, badgeLabel.length * 14 + 44);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#05070f"/>
        <stop offset="60%" stop-color="#0a0e1a"/>
        <stop offset="100%" stop-color="${pal.bg2}"/>
      </linearGradient>
      <radialGradient id="glowR" cx="84%" cy="50%" r="48%">
        <stop offset="0%" stop-color="${pal.c1}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${pal.c1}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="glowL" cx="15%" cy="10%" r="55%">
        <stop offset="0%" stop-color="${pal.c2}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${pal.c2}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="accentGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${pal.c1}"/>
        <stop offset="100%" stop-color="${pal.c2}"/>
      </linearGradient>
      <linearGradient id="textFade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#05070f" stop-opacity="0.92"/>
        <stop offset="62%" stop-color="#05070f" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#05070f" stop-opacity="0.05"/>
      </linearGradient>
    </defs>

    <rect width="1200" height="630" fill="url(#bg)"/>
    <rect width="1200" height="630" fill="url(#glowR)"/>
    <rect width="1200" height="630" fill="url(#glowL)"/>

    <!-- Geometric Motif Right Side -->
    ${motifMarkup}

    <!-- Subtle Readability Veil on Left -->
    <rect width="840" height="630" fill="url(#textFade)"/>

    <!-- Top Accent Bar -->
    <rect x="0" y="0" width="1200" height="8" fill="url(#accentGrad)"/>

    <!-- Category Pill -->
    <rect x="72" y="96" width="${badgeWidth}" height="42" rx="21" fill="${pal.c1}" fill-opacity="0.16" stroke="${pal.c1}" stroke-opacity="0.6" stroke-width="1.5"/>
    <circle cx="96" cy="117" r="5" fill="${pal.c1}"/>
    <text x="112" y="124" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="${pal.c1}" letter-spacing="1.4">${esc(badgeLabel)}</text>

    <!-- Title -->
    ${titleMarkup}

    <!-- Bottom Footer -->
    <line x1="72" y1="530" x2="720" y2="530" stroke="${pal.c1}" stroke-opacity="0.4" stroke-width="2"/>
    <rect x="72" y="554" width="38" height="38" rx="10" fill="url(#accentGrad)"/>
    <text x="91" y="581" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff">A</text>
    <text x="122" y="581" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff" letter-spacing="0.5">AI MASTER</text>
    <text x="275" y="580" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="500" fill="#94a3b8">• aimasterblog.in${readTime ? `  •  ${esc(readTime)} read` : ""}</text>
  </svg>`;
}

function updateFrontmatterCover(raw, coverFilename) {
  const nl = raw.includes("\r\n") ? "\r\n" : "\n";
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return raw;
  let fm = match[1];
  if (/^cover:/m.test(fm)) {
    fm = fm.replace(/^cover:.*$/m, `cover: "${coverFilename}"`);
  } else {
    fm = fm.trimEnd() + `${nl}cover: "${coverFilename}"`;
  }
  return `---${nl}${fm}${nl}---` + raw.slice(match[0].length);
}

async function main() {
  const files = fs
    .readdirSync(BLOGS_DIR)
    .filter((f) => f.endsWith(".md") && f !== "post-index.md")
    .sort();

  let generated = 0;
  let skipped = 0;

  for (const file of files) {
    const slug = file.replace(/\.md$/, "");
    const fullPath = path.join(BLOGS_DIR, file);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(raw);

    const existingCover = typeof data.cover === "string" ? data.cover.trim() : "";
    if (
      existingCover &&
      existingCover.includes(".") &&
      !/\s/.test(existingCover) &&
      fs.existsSync(path.join(PUB_BLOGS, existingCover))
    ) {
      skipped++;
      continue;
    }

    const coverFilename = `${slug.toLowerCase()}.jpg`;
    const outPath = path.join(PUB_BLOGS, coverFilename);
    const category = typeof data.category === "string" && data.category.trim() ? data.category.trim() : "AI Tools";
    const title = typeof data.title === "string" && data.title.trim() ? data.title.trim() : slug.replace(/-/g, " ");
    const readTime = typeof data.readTime === "string" ? data.readTime.trim() : "";

    const svg = Buffer.from(buildCoverSvg({ slug, title, category, readTime }));
    await sharp(svg).jpeg({ quality: 86, mozjpeg: true }).toFile(outPath);

    const updatedRaw = updateFrontmatterCover(raw, coverFilename);
    fs.writeFileSync(fullPath, updatedRaw, "utf8");
    generated++;
  }

  console.log(`Done! Generated: ${generated} covers | Skipped (already had image): ${skipped}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
