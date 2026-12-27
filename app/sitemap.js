import { getPostSummaries } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default function sitemap() {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0, changeFrequency: "daily" },
    { path: "/start-here", priority: 0.9, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.9, changeFrequency: "daily" },
    { path: "/prompts", priority: 0.9, changeFrequency: "weekly" },
    { path: "/ai-tools", priority: 0.8, changeFrequency: "weekly" },
    { path: "/links", priority: 0.7, changeFrequency: "weekly" },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.4, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.4, changeFrequency: "yearly" },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const postRoutes = getPostSummaries().map((post) => {
    const parsedDate = post.date ? new Date(post.date) : null;
    const lastModified = parsedDate && !isNaN(parsedDate.getTime()) ? parsedDate : now;
    return {
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  return [...staticRoutes, ...postRoutes];
}
