import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import Link from "next/link";

export const metadata = {
  title: "Links — AI MASTER",
  description: "Latest articles and resources from AI MASTER",
};

export default function LinksPage() {
  const posts = getAllPosts();
  const latest5 = posts.slice(0, 5);

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff", fontFamily: "'Outfit', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #05070f; }

        .nav-link-item { transition: color 0.2s; }
        .nav-link-item:hover { color: #f97316 !important; }

        @media (max-width: 768px) {
          .nav-links { display: flex !important; flex-direction: column !important; gap: 1rem !important; }
          .link-card { padding: 2rem !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0 2rem", height: "64px",
        background: "rgba(5,7,15,0.97)",
        borderBottom: "1px solid rgba(249,115,22,0.18)",
        position: "sticky", top: 0, zIndex: 100,
        backdropFilter: "blur(16px)",
      }}>
        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: 32, height: 32, borderRadius: "8px",
            background: "linear-gradient(135deg, #f97316, #dc2626)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem"
          }}>⚡</div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.15rem", color: "#fff", letterSpacing: "-0.02em" }}>AI MASTER</span>
        </a>

        <div className="desktop-nav" style={{ display: "flex", gap: "2rem" }}>
          {[["Home", "/"], ["Blog", "/blog"], ["Links", "/links"], ["About", "/about"], ["Contact", "/contact"]].map(([label, href]) => (
            <Link key={label} href={href}
              style={{
                fontFamily: "'Syne', sans-serif", fontSize: "0.87rem", fontWeight: 600,
                color: label === "Links" ? "#f97316" : "rgba(255,255,255,0.5)",
                textDecoration: "none",
                borderBottom: label === "Links" ? "2px solid #f97316" : "2px solid transparent",
                paddingBottom: "2px",
              }}>{label}</Link>
          ))}
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div style={{ minHeight: "calc(100vh - 64px)", background: "#05070f", color: "#fff", fontFamily: "'Outfit', sans-serif", padding: "3rem 2rem" }}>

        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 800, color: "#fff", lineHeight: 1.1,
          letterSpacing: "-0.04em", marginBottom: "2rem",
        }}>
          Latest from AI MASTER
        </h1>

        {latest5.length === 0 ? (
          <p style={{ color: "#64748b", fontSize: "1.2rem", textAlign: "center" }}>
            No articles yet. Check back soon!
          </p>
        ) : (
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            {latest5.map((post) => (
              <div key={post.slug} style={{ marginBottom: "3rem", paddingBottom: "3rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#f97316", display: "inline-block", flexShrink: 0 }} />
                  <span style={{ color: "#f97316", fontFamily: "'Syne', sans-serif", fontSize: "0.85rem", fontWeight: 700 }}>{post.category}</span>
                </div>

                <h2 style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "1.4rem", fontWeight: 800, color: "#fff",
                  lineHeight: 1.3, marginBottom: "0.8rem", letterSpacing: "-0.03em",
                }}>
                  {post.title}
                </h2>

                <p style={{ color: "#64748b", fontSize: "0.98rem", lineHeight: 1.7, marginBottom: "1.2rem", fontFamily: "'Outfit', sans-serif" }}>
                  {post.excerpt || ""}
                </p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ color: "#f97316", fontSize: "0.8rem", fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>{post.author}</span>
                  <span style={{ color: "#1e293b", fontSize: "0.78rem", fontFamily: "'Outfit', sans-serif" }}>{post.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: "4rem", paddingTop: "4rem", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <a href="/blog" style={{
            display: "inline-block", background: "#f97316", color: "#fff",
            padding: "0.8rem 1.75rem", borderRadius: "10x", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.9rem",
            textDecoration: "none", letterSpacing: "0.02em",
            boxShadow: "0 0 24px rgba(249,115,22,0.35)",
            transition: "all 0.2s",
          }}>
            → Browse All Articles
          </a>
        </div>

      </div>

      {/* FOOTER */}
      <footer style={{
        background: "#030508",
        borderTop: "1px solid rgba(249,115,22,0.12)",
        padding: "2rem", textAlign: "center",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: 32, height: 32, borderRadius: "8px", background: "linear-gradient(135deg, #f97316, #dc2626)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>⚡</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.15rem", color: "#fff" }}>AI MASTER</span>
          </div>
          <p style={{ color: "#334155", fontSize: "0.85rem", lineHeight: 1.75, maxWidth: "280px", fontFamily: "'Outfit', sans-serif" }}>
            Your daily source for AI news, tool reviews, and in-depth tutorials.
          </p>
          <div style={{ display: "flex", gap: "12px", marginTop: "1.25rem", justifyContent: "center" }}>
            {[
              { label: "X", href: "https://x.com/", color: "#fff"     },
              { label: "LinkedIn", href: "https://www.linkedin.com/", color: "#0ea5e9" },
              { label: "YouTube", href: "https://www.youtube.com/", color: "#ef4444" },
              { label: "Instagram", href: "https://instagram.com/aimasterblog", color: "#f97316" },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{ width: 34, height: 34, borderRadius: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", textDecoration: "none", transition: "color 0.2s" }}>
                <div style={{ fontSize: "1.1rem", color: s.color || "#fff", flexShrink: 0 }}>{s.icon}</div>
                <div style={{ fontSize: "0.73rem", color: "#334155" }}>{s.label}</div>
              </a>
            ))}
          </div>
          <p style={{ color: "#475569", fontSize: "0.8rem", fontFamily: "'Outfit', sans-serif" }}>© {new Date().getFullYear()} AI MASTER. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}