import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPostSummaries } from "@/lib/posts";
import { siteConfig, CATEGORY_STYLES } from "@/lib/site";

export const metadata = {
  title: "Latest Links & Articles",
  description: `Quick access to the latest articles, tools, and official links from ${siteConfig.name}.`,
  alternates: { canonical: "/links" },
};

export default function LinksPage() {
  const latest = getPostSummaries().slice(0, 6);

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />
      <main
        style={{
          maxWidth: "780px",
          margin: "0 auto",
          padding: "4rem 1.25rem 2.5rem",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "2.75rem" }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              margin: "0 0 0.75rem",
            }}
          >
            Latest from {siteConfig.name}
          </h1>
          <p style={{ color: "#cbd5e1", fontSize: "1rem", margin: 0 }}>
            Tap any article below to read the full guide.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Link
            href="/prompts"
            className="blog-card"
            style={{
              padding: "1.45rem",
              border: "1px solid rgba(249,115,22,0.55)",
              background: "linear-gradient(135deg, rgba(249,115,22,0.16), rgba(15,23,42,0.9))",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#fb923c",
                fontSize: "0.72rem",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "0.5rem",
              }}
            >
              Featured eBook · ₹{siteConfig.ebook.priceInr} · Instant PDF
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.28rem",
                fontWeight: 800,
                color: "#fff",
                margin: "0 0 0.45rem",
              }}
            >
              {siteConfig.ebook.title}
            </h2>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "0.9rem",
                lineHeight: 1.6,
                margin: "0 0 0.85rem",
              }}
            >
              10 color-coded chapters, 93 pages, 1,000 copy-paste prompts for Career, SEO,
              Reels, Freelancing, Coding, WhatsApp Business & AI Agents.
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#fb923c", fontWeight: 700, fontSize: "0.86rem" }}>
                Get on Topmate →
              </span>
              <span style={{ color: "#94a3b8", fontSize: "0.8rem" }}>One-time ₹{siteConfig.ebook.priceInr}</span>
            </div>
          </Link>

          {latest.map((post) => {
            const cs = CATEGORY_STYLES[post.category] || {
              accent: "#f97316",
              bg: "rgba(249,115,22,0.12)",
            };
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-card"
                style={{ padding: "1.4rem" }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: cs.accent,
                    fontSize: "0.72rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "0.55rem",
                  }}
                >
                  {post.category}
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.2rem",
                    fontWeight: 800,
                    color: "#fff",
                    margin: "0 0 0.55rem",
                    lineHeight: 1.32,
                  }}
                >
                  {post.title}
                </h2>
                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: "0.9rem",
                    lineHeight: 1.65,
                    margin: "0 0 0.9rem",
                  }}
                >
                  {post.excerpt}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "0.8rem",
                    color: "#94a3b8",
                  }}
                >
                  <span>
                    <strong style={{ color: "#fb923c" }}>{post.author}</strong> · {post.date}
                  </span>
                  <span className="read-arrow">Read →</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link
            href="/blog"
            style={{
              display: "inline-block",
              background: "#f97316",
              color: "#fff",
              padding: "0.82rem 1.85rem",
              borderRadius: "10px",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.92rem",
              textDecoration: "none",
            }}
          >
            Browse All Articles →
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
