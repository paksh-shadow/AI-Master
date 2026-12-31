import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content", "blogs");
const publicBlogsDirectory = path.join(process.cwd(), "public", "blogs");

const CATEGORY_NORMALIZATION = {
  Productivity: "AI Tools",
  Industry: "Deep Dive",
};

function cleanString(value) {
  if (typeof value !== "string") return "";
  return value.replace(/^[\u201C\u201D"']+|[\u201C\u201D"']+$/g, "").trim();
}

function estimateReadTime(content) {
  const words = (content || "").trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min`;
}

function resolveCover(rawCover) {
  const cover = cleanString(rawCover);
  if (!cover) return "⚡";
  if (cover.includes(".") && !/\s/.test(cover)) {
    const imgPath = path.join(publicBlogsDirectory, cover);
    if (fs.existsSync(imgPath)) {
      return cover;
    }
    return "⚡";
  }
  return cover;
}

function parsePostFile(slug, includeContent = true) {
  const filePath = path.join(postsDirectory, `${slug}.md`);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContent);

  const rawCategory = cleanString(data.category) || "AI Tools";
  const category = CATEGORY_NORMALIZATION[rawCategory] || rawCategory;
  const excerpt =
    cleanString(data.excerpt) ||
    cleanString(data.metaDescription) ||
    (content || "")
      .replace(/^#+\s+.+$/gm, "")
      .replace(/[#*_`>\[\]]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160);

  const post = {
    slug,
    title: cleanString(data.title) || slug.replace(/-/g, " "),
    seoTitle: cleanString(data.seoTitle) || "",
    category,
    date: cleanString(data.date) || "",
    readTime: cleanString(data.readTime) || estimateReadTime(content),
    author: cleanString(data.author) || "Velqor",
    excerpt,
    metaDescription: cleanString(data.metaDescription) || excerpt,
    cover: resolveCover(data.cover),
    tags: Array.isArray(data.tags) ? data.tags : [],
    ...(includeContent ? { content } : {}),
  };

  return post;
}

function sortByDateDesc(a, b) {
  const ta = a.date ? new Date(a.date).getTime() : 0;
  const tb = b.date ? new Date(b.date).getTime() : 0;
  return (isNaN(tb) ? 0 : tb) - (isNaN(ta) ? 0 : ta);
}

export function getAllPosts({ includeContent = true } = {}) {
  if (!fs.existsSync(postsDirectory)) return [];

  const files = fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".md") && f !== "post-index.md");

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    return parsePostFile(slug, includeContent);
  });

  return posts.sort(sortByDateDesc);
}

export function getPostSummaries() {
  return getAllPosts({ includeContent: false });
}

export function getPostBySlug(slug) {
  if (!slug || typeof slug !== "string" || !/^[a-zA-Z0-9._-]+$/.test(slug)) return null;
  const filePath = path.join(postsDirectory, `${slug}.md`);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.resolve(postsDirectory) + path.sep)) return null;
  if (!fs.existsSync(filePath)) return null;

  return parsePostFile(slug, true);
}

export function getAllSlugs() {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".md") && f !== "post-index.md")
    .map((f) => f.replace(/\.md$/, ""));
}
