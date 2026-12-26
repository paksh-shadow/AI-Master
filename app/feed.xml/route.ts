import { remark } from "remark";
import html from "remark-html";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function safeCdata(str: string): string {
  return String(str || "").replace(/]]>/g, "]]]]><![CDATA[>");
}

export async function GET() {
  const recentPosts = getAllPosts().slice(0, 20);
  const absoluteOgImage = siteConfig.ogImage.startsWith("http")
    ? siteConfig.ogImage
    : `${siteConfig.url}${siteConfig.ogImage}`;

  const rssItems = await Promise.all(
    recentPosts.map(async (post) => {
      const postUrl = `${siteConfig.url}/blog/${post.slug}`;
      const pubDateObj = post.date ? new Date(post.date) : new Date();
      const pubDate = isNaN(pubDateObj.getTime())
        ? new Date().toUTCString()
        : pubDateObj.toUTCString();

      let renderedContent = "";
      try {
        const processed = await remark().use(html).process(post.content || "");
        renderedContent = processed.toString();
      } catch {
        renderedContent = escapeXml(post.excerpt || "");
      }

      const categories = [post.category, ...(Array.isArray(post.tags) ? post.tags : [])]
        .filter(Boolean)
        .map((cat) => `<category>${escapeXml(String(cat))}</category>`)
        .join("");

      return `
    <item>
      <title><![CDATA[${safeCdata(post.title)}]]></title>
      <link>${escapeXml(postUrl)}</link>
      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
      <description><![CDATA[${safeCdata(post.excerpt)}]]></description>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(siteConfig.email)} (${escapeXml(post.author)})</author>
      ${categories}
      <content:encoded><![CDATA[${safeCdata(renderedContent)}]]></content:encoded>
    </item>`;
    })
  );

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title><![CDATA[${safeCdata(siteConfig.name)}]]></title>
    <link>${escapeXml(siteConfig.url)}</link>
    <description><![CDATA[${safeCdata(siteConfig.description)}]]></description>
    <language>en-IN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(siteConfig.url)}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${escapeXml(absoluteOgImage)}</url>
      <title>${escapeXml(siteConfig.name)}</title>
      <link>${escapeXml(siteConfig.url)}</link>
    </image>
    ${rssItems.join("")}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
