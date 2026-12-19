"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const catStyle = {
  "AI Tools":    { accent: "#f97316", bg: "rgba(249,115,22,0.12)" },
  Tutorials:     { accent: "#22d3ee", bg: "rgba(34,211,238,0.12)" },
  "Deep Dive":   { accent: "#a78bfa", bg: "rgba(167,139,250,0.12)" },
  Education:     { accent: "#34d399", bg: "rgba(52,211,153,0.12)" },
  Productivity:  { accent: "#fbbf24", bg: "rgba(251,191,36,0.12)" },
  Industry:      { accent: "#f472b6", bg: "rgba(244,114,182,0.12)" },
};

const categories = ["All", "AI Tools", "Tutorials", "Deep Dive", "Education", "Productivity", "Industry"];

export default function BlogCategoryFilter({ initialPosts, onSelectCategory }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const posts = initialPosts;

  const filtered = activeCategory === "All"
    ? posts
    : posts.filter(p => p.category === activeCategory);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
  };

  return (
    <>
      <div className="cat-bar" style={{
        display: "flex", gap: "0.6rem", justifyContent: "center",
        padding: "1.5rem 2rem", flexWrap: "wrap"
      }}>
        {categories.map((cat) => {
          const cs = catStyle[cat] || { accent: "#f97316", bg: "rgba(249,115,22,0.12)" };
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              className="cpill"
              style={{
                padding: "0.45rem 1.1rem", borderRadius: "20px",
                background: isActive ? (cat === "All" ? "#f97316" : cs.bg) : "rgba(255,255,255,0.05)",
                color: isActive ? (cat === "All" ? "#fff" : cs.accent) : "#475569",
                border: isActive && cat !== "All" ? `1px solid ${cs.accent}33` : "1px solid transparent",
                fontFamily: "'Syne', sans-serif", fontSize: "0.82rem", fontWeight: 700,
                letterSpacing: "0.03em",
              }}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* POSTS GRID */}
      <main className="blog-grid" style={{
        maxWidth: "1100px", margin: "0 auto",
        padding: "0.5rem 1.5rem 5rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "1.5rem",
      }}>
        {filtered.length === 0 ? (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "5rem 2rem", color: "#334155", fontFamily: "'Outfit', sans-serif" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
            <p>{posts.length === 0 ? "No posts found." : "This category has no posts yet."}</p>
          </div>
        ) : filtered.map((post) => {
          const cs = catStyle[post.category] || { accent: "#f97316", bg: "rgba(249,115,22,0.1)" };
          return (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
              <div style={{
                background: `linear-gradient(135deg, ${cs.bg}, rgba(5,7,15,0.85))`,
                height: "110px", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: "3.2rem",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}>
                {post.cover && post.cover.includes('.') ? (
                  <Image
                    src={`/blogs/${post.cover}`}
                    alt={post.title}
                    width={320}
                    height={110}
                    style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: "8px", objectFit: "cover" }}
                    sizes="100vw"
                  />
                ) : (
                  <div style={{ fontSize: "2rem", color: cs.accent, textShadow: `0 0 20px ${cs.accent}40` }}>
                    {post.cover}
                  </div>
                )}
              </div>
              <div style={{ padding: "1.4rem", flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 4,
                  background: cs.bg, color: cs.accent,
                  padding: "0.22rem 0.65rem", borderRadius: "10px",
                  fontSize: "0.68rem", fontFamily: "'Syne', sans-serif",
                  fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
                  marginBottom: "0.85rem", alignSelf: "flex-start",
                  border: `1px solid ${cs.accent}33`,
                }}>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: cs.accent, display: "inline-block" }} />
                  {post.category}
                </div>
                <h2 style={{
                  fontFamily: "'Syne', sans-serif", fontSize: "1.05rem", fontWeight: 700,
                  color: "#e2e8f0", lineHeight: 1.35, marginBottom: "0.7rem",
                  letterSpacing: "-0.01em",
                }}>{post.title}</h2>
                <p style={{ color: "#475569", fontSize: "0.85rem", lineHeight: 1.65, marginBottom: "1.2rem", flex: 1 }}>{post.excerpt}</p>
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem",
                }}>
                  <div>
                    <div style={{ color: "#f97316", fontSize: "0.75rem", fontWeight: 600 }}>{post.author}</div>
                    <div style={{ color: "#334155", fontSize: "0.72rem" }}>{post.date} · {post.readTime} read</div>
                  </div>
                  <span className="read-arrow">Read →</span>
                </div>
              </div>
            </Link>
          );
        })}
      </main>
    </>
  );
}