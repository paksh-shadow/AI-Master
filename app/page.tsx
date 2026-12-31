import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterBox from "@/components/NewsletterBox";
import AudienceLanes from "@/components/AudienceLanes";
import BlogCategoryFilter from "@/app/blog/BlogCategoryFilter";
import { getPostSummaries } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: `${siteConfig.name} — AI Tools, Tutorials & Guides in Hinglish & English`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const posts = getPostSummaries();

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo-eclipse.png`,
        width: 1024,
        height: 1024,
      },
    },
  };

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />

      <main>
        <section
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "4.5rem 1.25rem 2.75rem",
            textAlign: "center",
            background:
              "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(249,115,22,0.18) 0%, transparent 72%)",
          }}
        >
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(249,115,22,0.12)",
                border: "1px solid rgba(249,115,22,0.35)",
                color: "#fb923c",
                borderRadius: "20px",
                padding: "0.35rem 1rem",
                fontSize: "0.74rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "1.4rem",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#f97316",
                  display: "inline-block",
                  boxShadow: "0 0 8px #f97316",
                }}
              />
              {posts.length} Articles Published
            </div>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.85rem, 6.5vw, 4.6rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.04em",
                margin: "0 0 1.15rem",
                color: "#fff",
              }}
            >
              AI ko samjho
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #f97316, #ef4444)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                apni bhasha mein
              </span>
            </h1>

            <p
              style={{
                color: "#fb923c",
                fontSize: "0.95rem",
                fontWeight: 600,
                margin: "0 0 0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Indian professionals ke liye practical AI guide
            </p>

            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1.05rem",
                lineHeight: 1.75,
                maxWidth: "560px",
                margin: "0 auto 2rem",
              }}
            >
              Daily insights in Hindi + English that help you actually use AI tools,
              agents, and automation at work — no fluff, only what works.
            </p>

            <div
              style={{
                display: "flex",
                gap: "0.9rem",
                justifyContent: "center",
                flexWrap: "wrap",
                minHeight: "52px",
              }}
            >
              <Link
                href="/blog"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#f97316",
                  color: "#fff",
                  padding: "0.82rem 1.75rem",
                  borderRadius: "12px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.94rem",
                  textDecoration: "none",
                  boxShadow: "0 0 24px rgba(249,115,22,0.35)",
                }}
              >
                Read Latest AI Blogs →
              </Link>
              <Link
                href="/prompts"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(249,115,22,0.12)",
                  border: "1.5px solid rgba(249,115,22,0.55)",
                  color: "#fdba74",
                  padding: "0.82rem 1.55rem",
                  borderRadius: "12px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "0.94rem",
                  textDecoration: "none",
                }}
              >
                1,000 AI Prompts — ₹{siteConfig.ebook.priceInr}
              </Link>
              <Link
                href="/start-here"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "#e2e8f0",
                  padding: "0.82rem 1.4rem",
                  borderRadius: "12px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  textDecoration: "none",
                }}
              >
                Start Here
              </Link>
            </div>
            <p
              style={{
                margin: "1.1rem auto 0",
                fontSize: "0.82rem",
                color: "#94a3b8",
              }}
            >
              Naye ho?{" "}
              <a
                href="#newsletter"
                style={{ color: "#34d399", fontWeight: 700, textDecoration: "underline" }}
              >
                Free 1-page AI Starter Kit PDF lo ↓
              </a>{" "}
              · Ya{" "}
              <Link href="/ai-tools" style={{ color: "#cbd5e1", textDecoration: "underline" }}>
                AI Tools Directory dekho
              </Link>
            </p>
          </div>
        </section>

        <AudienceLanes />

        <BlogCategoryFilter initialPosts={posts} showFeatured />

        <div style={{ padding: "0 1.25rem" }}>
          <NewsletterBox />
        </div>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
