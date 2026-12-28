import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCategoryFilter from "./BlogCategoryFilter";
import { getPostSummaries } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Blog — AI Tools, Tutorials & Guides",
  description:
    "Browse practical AI tutorials, tool reviews, AI agents, cybersecurity updates, and deep dives in Hinglish & English.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog | ${siteConfig.name}`,
    description:
      "Browse practical AI tutorials, tool reviews, AI agents, cybersecurity updates, and deep dives in Hinglish & English.",
    url: `${siteConfig.url}/blog`,
  },
};

export default async function BlogPage({ searchParams }) {
  const posts = getPostSummaries();
  const params = await searchParams;
  const initialCategory =
    typeof params?.category === "string" ? params.category : "All";

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />

      <main>
        <section
          style={{
            padding: "4rem 1.25rem 2rem",
            textAlign: "center",
            background:
              "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(249,115,22,0.14) 0%, transparent 72%)",
          }}
        >
          <div style={{ maxWidth: "720px", margin: "0 auto" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(249,115,22,0.12)",
                border: "1px solid rgba(249,115,22,0.35)",
                color: "#fb923c",
                borderRadius: "20px",
                padding: "0.3rem 1rem",
                fontSize: "0.73rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "1.2rem",
              }}
            >
              {posts.length} Articles Published
            </div>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.4rem)",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                margin: "0 0 1rem",
              }}
            >
              AI Tools, Tutorials & Guides
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1rem",
                maxWidth: "520px",
                margin: "0 auto 1.25rem",
                lineHeight: 1.7,
              }}
            >
              Deep dives, hands-on tutorials, tool reviews, and AI industry insights —
              written in easy-to-follow Hinglish &amp; English.
            </p>

            <Link
              href="/"
              style={{
                color: "#fb923c",
                fontSize: "0.86rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              ← Back to Home
            </Link>
          </div>
        </section>

        <BlogCategoryFilter initialPosts={posts} initialCategory={initialCategory} />
      </main>

      <Footer />
    </div>
  );
}
