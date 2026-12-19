import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/lib/posts";
import Script from "next/script";
import BlogCategoryFilter from "./BlogCategoryFilter";

const siteConfig = { name: "AI MASTER", url: "https://aimasterblog.in" };

const catStyle = {
  "AI Tools":    { accent: "#f97316", bg: "rgba(249,115,22,0.12)" },
  Tutorials:     { accent: "#22d3ee", bg: "rgba(34,211,238,0.12)" },
  "Deep Dive":   { accent: "#a78bfa", bg: "rgba(167,139,250,0.12)" },
  Education:     { accent: "#34d399", bg: "rgba(52,211,153,0.12)" },
  Productivity:  { accent: "#fbbf24", bg: "rgba(251,191,36,0.12)" },
  Industry:      { accent: "#f472b6", bg: "rgba(244,114,182,0.12)" },
};

const categories = ["All", "AI Tools", "Tutorials", "Deep Dive", "Education", "Productivity", "Industry"];

export async function generateMetadata() {
  return {
    title: "AI MASTER - Blog",
    description: "Latest AI tools, tutorials, and guides — read articles on AI Master Blog",
    openGraph: {
      title: "AI Master - Blog",
      description: "Latest AI tools, tutorials, and guides — read articles on AI Master Blog",
      url: "https://aimasterblog.in/blog",
    },
    twitter: {
      card: "summary_large_image",
      title: "AI Master - Blog",
      description: "Latest AI tools, tutorials, and guides — read articles on AI Master Blog",
    },
  };
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #05070f; }
        .blog-card {
          display: flex; flex-direction: column;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px; overflow: hidden;
          text-decoration: none;
          transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
        }
        .blog-card:hover {
          transform: translateY(-6px);
          border-color: rgba(249,115,22,0.35);
          box-shadow: 0 20px 60px rgba(249,115,22,0.1);
        }
        .read-arrow {
          display: inline-block;
          background: rgba(249,115,22,0.1);
          border: 1px solid rgba(249,115,22,0.3);
          color: #f97316;
          padding: 0.38rem 0.85rem;
          border-radius: 8px;
          font-family: 'Syne', sans-serif;
          font-weight: 700; font-size: 0.75rem;
          transition: background 0.18s, color 0.18s;
        }
        .blog-card:hover .read-arrow { background: #f97316; color: #fff; }
        .cpill { transition: all 0.18s; cursor: pointer; border: none; outline: none; }
        .cpill:hover { opacity: 0.8; }
        @media (max-width: 768px) {
          .blog-grid { grid-template-columns: 1fr !important; padding: 0 1rem 3rem !important; }
          .blog-hero { padding: 3rem 1.2rem 2rem !important; }
          .cat-bar { overflow-x: auto !important; flex-wrap: nowrap !important; justify-content: flex-start !important; padding: 0 1rem 1.5rem !important; scrollbar-width: none; }
          .cat-bar::-webkit-scrollbar { display: none; }
          .desktop-nav { display: none !important; }
        }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff", fontFamily: "'Outfit', sans-serif" }}>

        {/* NAVBAR */}
        <nav style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "0 2rem", height: "64px",
          background: "rgba(5,7,15,0.97)",
          borderBottom: "1px solid rgba(249,115,22,0.18)",
          position: "sticky", top: 0, zIndex: 100,
          backdropFilter: "blur(16px)",
        }}>
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: 32, height: 32, borderRadius: "8px", background: "linear-gradient(135deg, #f97316, #dc2626)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>⚡</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.15rem", color: "#fff", letterSpacing: "-0.02em" }}>{siteConfig.name}</span>
          </Link>
          <div className="desktop-nav" style={{ display: "flex", gap: "2rem" }}>
            {[["Home", "/"], ["Blogs", "/blog"], ["AI Tools", "/ai-tools"], ["About Us", "/about"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={label} href={href} style={{
                fontFamily: "'Syne', sans-serif", fontSize: "0.87rem", fontWeight: 600,
                color: label === "Blogs" ? "#f97316" : "rgba(255,255,255,0.5)",
                textDecoration: "none",
                borderBottom: label === "Blogs" ? "2px solid #f97316" : "2px solid transparent",
                paddingBottom: "2px"
              }}>{label}</Link>
            ))}
          </div>
        </nav>

        {/* BACK TO HOME BUTTON */}
        <div style={{
          padding: "1rem 2rem", margin: "1rem 0",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}>
          <Link href="/" style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            color: "#f97316", fontFamily: "'Syne', sans-serif",
            fontSize: "0.875rem", fontWeight: 700,
            textDecoration: "none",
            transition: "color 0.18s, border-color 0.18s",
            outline: "none",
          }}>
            <kbd style={{ color: "rgba(255,255,255,0.8)", fontFamily: "inherit" }}>←</kbd>
            Back to Home
          </Link>
        </div>

        {/* HERO */}
        <section className="blog-hero" style={{
          padding: "4rem 2rem 2.5rem", textAlign: "center",
          background: "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(249,115,22,0.13) 0%, transparent 70%)",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.3)",
            color: "#f97316", borderRadius: "20px",
            padding: "0.3rem 1rem", fontSize: "0.72rem",
            fontFamily: "'Syne', sans-serif", fontWeight: 700,
            letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.25rem"
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f97316", display: "inline-block", boxShadow: "0 0 8px #f97316" }} />
            {posts.length}+ Articles Published
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800, lineHeight: 1.1,
            letterSpacing: "-0.04em", marginBottom: "1rem",
          }}>
            AI Tools & Tutorials - Stay Ahead with AI Master Blog
          </h1>
          <p style={{ color: "#475569", fontSize: "1rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
            Deep dives, tutorials, tool reviews, and AI industry insights — all in one place.
          </p>
        </section>

        {/* CATEGORY FILTER - Client Component */}
        <BlogCategoryFilter initialPosts={posts} />


        {/* FOOTER */}
        <footer style={{ background: "#030508", borderTop: "1px solid rgba(249,115,22,0.12)", padding: "2rem", textAlign: "center" }}>
          <Link href="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "0.75rem" }}>
            <div style={{ width: 28, height: 28, borderRadius: "7px", background: "linear-gradient(135deg, #f97316, #dc2626)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem" }}>⚡</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1rem", color: "#fff" }}>{siteConfig.name}</span>
          </Link>
          <p style={{ color: "#334155", fontSize: "0.8rem" }}>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </footer>

      </div>
    </>
  );
}