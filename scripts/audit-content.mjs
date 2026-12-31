import fs from "fs";
import path from "path";

const BLOG_DIR = path.join(process.cwd(), "content", "blogs");
const files = fs
  .readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith(".md") && f !== "post-index.md");
const validSlugs = new Set(files.map((f) => f.replace(/\.md$/, "")));

const BAD_PATTERNS = [
  { label: "Typo: Automaation", re: /Automaation/i },
  { label: "Typo: Pda Impact", re: /Pda Impact/i },
  { label: "Typo: jinhenin", re: /\bjinhenin\b/i },
  { label: "Typo: Jhimbhik", re: /\bJhimbhik\b/i },
  { label: "Typo: Privasi", re: /\bPrivasi\b/i },
  { label: "Spanish leak: Soluciones", re: /\bSoluciones\b/i },
  { label: "Prompt leak: bas reply karo", re: /bas reply karo\s+"?Checklist/i },
  { label: "Pricing regression: 200-400 GB", re: /200\s*[–-]\s*400\s*GB|200\s*GB\s*[–-]\s*400\s*GB/i },
  { label: "Stale relative phrase: Kal yaani", re: /\bKal yaani\b/i },
  { label: "Stale claim: number one viral", re: /\bnumber one viral\b/i },
  { label: "AI tell: apnehisab", re: /\bapnehisab\b/i },
  { label: "AI attribution leak: Article by Claude", re: /Article by Claude/i },
  { label: "Prompt leak: Google SEO Tip", re: /Google SEO Tip \(article ke liye\)/i },
  { label: "Typo: poochni chahiye", re: /guide poochni chahiye/i },
];

const REQUIRED_FIELDS = ["title", "category", "date", "excerpt", "metaDescription", "author"];

let errors = 0;

for (const file of files) {
  const fullPath = path.join(BLOG_DIR, file);
  const raw = fs.readFileSync(fullPath, "utf8");
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);

  if (!fmMatch) {
    console.error(`[ERROR] ${file}: Missing or malformed YAML frontmatter`);
    errors++;
    continue;
  }

  const [, frontmatter, body] = fmMatch;

  // 1. Required frontmatter fields
  for (const field of REQUIRED_FIELDS) {
    if (!new RegExp(`^${field}:`, "m").test(frontmatter)) {
      console.error(`[ERROR] ${file}: Missing frontmatter field "${field}"`);
      errors++;
    }
  }

  // 2. Known typo, prompt-leak & pricing regressions
  for (const rule of BAD_PATTERNS) {
    if (rule.re.test(raw)) {
      console.error(`[ERROR] ${file}: Matched "${rule.label}"`);
      errors++;
    }
  }

  // 3. Duplicate paragraph check (>= 80 chars normalized)
  const seen = new Set();
  const paragraphs = body
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => p.length >= 80 && !p.startsWith("|") && !p.startsWith("```"));

  for (const p of paragraphs) {
    if (seen.has(p)) {
      console.error(`[ERROR] ${file}: Duplicated paragraph detected: "${p.slice(0, 75)}..."`);
      errors++;
    }
    seen.add(p);
  }

  // 4. Broken internal /blog/<slug> links
  const linkMatches = body.matchAll(/\]\(\/blog\/([^)#?\s]+)(?:[#?][^)\s]*)?\)/g);
  for (const m of linkMatches) {
    const slug = m[1];
    if (!validSlugs.has(slug)) {
      console.error(`[ERROR] ${file}: Broken internal blog link -> /blog/${slug}`);
      errors++;
    }
  }

  // 5. Optional seoTitle length guard (Bing flags > 70 chars)
  const seoTitleMatch = frontmatter.match(/^seoTitle:\s*(.+)$/m);
  if (seoTitleMatch) {
    const seoVal = seoTitleMatch[1].replace(/^["']|["']$/g, "").trim();
    if (seoVal.length > 70) {
      console.error(`[ERROR] ${file}: seoTitle exceeds 70 chars (${seoVal.length}): "${seoVal}"`);
      errors++;
    }
  }

  // 5b. Meta description length guard (Bing recommends 25-160 chars)
  const metaMatch = frontmatter.match(/^metaDescription:\s*(.+)$/m);
  if (metaMatch) {
    const metaVal = metaMatch[1].replace(/^["']|["']$/g, "").trim();
    if (metaVal.length > 160) {
      console.error(`[ERROR] ${file}: metaDescription exceeds 160 chars (${metaVal.length})`);
      errors++;
    } else if (metaVal.length < 50) {
      console.error(`[ERROR] ${file}: metaDescription too short (${metaVal.length} chars)`);
      errors++;
    }
  }

  // 6. Truncated final line check (ends abruptly mid-letter without closing punctuation/symbol)
  const trimmedEnd = body.trim();
  const lastLine = trimmedEnd.split(/\r?\n/).pop() || "";
  if (lastLine.length > 15 && /[a-z]{3}$/.test(lastLine) && !lastLine.startsWith("http") && !lastLine.endsWith(")")) {
    console.warn(`[WARN] ${file}: Final line may be truncated (no punctuation): "${lastLine.slice(-45)}"`);
  }
}

console.log(`\nScanned ${files.length} blog posts. Total errors: ${errors}`);
if (errors > 0) {
  process.exit(1);
}
