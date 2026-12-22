import { getAllPosts } from "@/lib/posts";
import { getAllSlugs } from "@/lib/posts";

export async function GET() {
  const posts = getAllPosts();

  const urls = [
    // Static pages
    { url: "https://aimasterblog.in", lastmod: new Date() },
    { url: "https://aimasterblog.in/blog", lastmod: new Date() },
    { url: "https://aimasterblog.in/ai-tools", lastmod: new Date() },
    { url: "https://aimasterblog.in/about", lastmod: new Date() },
    { url: "https://aimasterblog.in/contact", lastmod: new Date() },
    { url: "https://aimasterblog.in/disclaimer", lastmod: new Date() },
    { url: "https://aimasterblog.in/links", lastmod: new Date() },
    { url: "https://aimasterblog.in/privacy-policy", lastmod: new Date() },
    { url: "https://aimasterblog.in/sitemap.xml", lastmod: new Date() },
    { url: "https://aimasterblog.in/terms-and-conditions", lastmod: new Date() },
  ];

  // Add all blog posts dynamically
  posts.forEach((post) => {
    const dateObj = post.date ? new Date(post.date) : null;
    const lastmod = dateObj && !isNaN(dateObj) ? dateObj : null;

    urls.push({
      url: `https://www.aimasterblog.in/blog/${post.slug}`,
      lastmod: lastmod ? lastmod.toISOString().split("T")[0] : undefined,
    });
  });

  // Build XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(
      (u) => `
  <url>
    <loc>${u.url}</loc>
    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}
  </url>`
    )
    .join("")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}