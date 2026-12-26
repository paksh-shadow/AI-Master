"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, CATEGORY_STYLES } from "@/lib/site";

const FILTER_OPTIONS = ["All", ...CATEGORIES];

function PostCard({ post }) {
  const cs = CATEGORY_STYLES[post.category] || {
    accent: "#f97316",
    bg: "rgba(249,115,22,0.12)",
  };
  const isImageCover =
    typeof post.cover === "string" &&
    post.cover.includes(".") &&
    !/\s/.test(post.cover);

  return (
    <Link href={`/blog/${post.slug}`} className="blog-card">
      <div
        style={{
          background: `linear-gradient(135deg, ${cs.bg}, rgba(5,7,15,0.9))`,
          height: "130px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {isImageCover ? (
          <Image
            src={`/blogs/${post.cover}`}
            alt={post.title}
            width={480}
            height={220}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 360px"
          />
        ) : (
          <span
            aria-hidden="true"
            style={{
              fontSize: "2.4rem",
              color: cs.accent,
              textShadow: `0 0 24px ${cs.accent}55`,
            }}
          >
            {post.cover || "⚡"}
          </span>
        )}
      </div>

      <div
        style={{
          padding: "1.35rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            background: cs.bg,
            color: cs.accent,
            padding: "0.24rem 0.65rem",
            borderRadius: "10px",
            fontSize: "0.68rem",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: "0.85rem",
            alignSelf: "flex-start",
            border: `1px solid ${cs.accent}33`,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: cs.accent,
              display: "inline-block",
            }}
          />
          {post.category}
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.06rem",
            fontWeight: 700,
            color: "#f1f5f9",
            lineHeight: 1.38,
            margin: "0 0 0.7rem",
            letterSpacing: "-0.01em",
          }}
        >
          {post.title}
        </h2>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "0.88rem",
            lineHeight: 1.65,
            margin: "0 0 1.25rem",
            flex: 1,
          }}
        >
          {post.excerpt}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.75rem",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "0.95rem",
          }}
        >
          <div>
            <div style={{ color: "#fb923c", fontSize: "0.78rem", fontWeight: 600 }}>
              {post.author}
            </div>
            <div style={{ color: "#94a3b8", fontSize: "0.74rem" }}>
              {post.date} · {post.readTime} read
            </div>
          </div>
          <span className="read-arrow">Read →</span>
        </div>
      </div>
    </Link>
  );
}

/**
 * @param {{ initialPosts?: Array<any>, initialCategory?: string, showFeatured?: boolean, maxItems?: number | null }} props
 */
export default function BlogCategoryFilter({
  initialPosts = [],
  initialCategory = "All",
  showFeatured = false,
  maxItems = null,
}) {
  const validInitial = FILTER_OPTIONS.includes(initialCategory)
    ? initialCategory
    : "All";
  const [activeCategory, setActiveCategory] = useState(validInitial);

  const filtered =
    activeCategory === "All"
      ? initialPosts
      : initialPosts.filter((p) => p.category === activeCategory);

  const featuredPost =
    showFeatured && activeCategory === "All" && filtered.length > 0
      ? filtered[0]
      : null;

  const listWithoutFeatured = featuredPost ? filtered.slice(1) : filtered;
  const visiblePosts =
    typeof maxItems === "number"
      ? listWithoutFeatured.slice(0, maxItems)
      : listWithoutFeatured;

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter articles by category"
        style={{
          display: "flex",
          gap: "0.6rem",
          justifyContent: "center",
          padding: "0.75rem 1.25rem 2rem",
          flexWrap: "wrap",
          maxWidth: "1140px",
          margin: "0 auto",
        }}
      >
        {FILTER_OPTIONS.map((cat) => {
          const cs = CATEGORY_STYLES[cat] || {
            accent: "#f97316",
            bg: "rgba(249,115,22,0.12)",
          };
          const isActive = activeCategory === cat;
          const count =
            cat === "All"
              ? initialPosts.length
              : initialPosts.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              className="cpill"
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "0.45rem 1rem",
                borderRadius: "20px",
                background: isActive
                  ? cat === "All"
                    ? "#f97316"
                    : cs.bg
                  : "rgba(255,255,255,0.04)",
                color: isActive
                  ? cat === "All"
                    ? "#fff"
                    : cs.accent
                  : "#cbd5e1",
                borderColor:
                  isActive && cat !== "All"
                    ? `${cs.accent}66`
                    : isActive
                    ? "#f97316"
                    : "rgba(255,255,255,0.1)",
                fontFamily: "var(--font-display)",
                fontSize: "0.8rem",
                fontWeight: 700,
              }}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {featuredPost && (() => {
        const cs = CATEGORY_STYLES[featuredPost.category] || {
          accent: "#f97316",
          bg: "rgba(249,115,22,0.12)",
        };
        const isImageCover =
          typeof featuredPost.cover === "string" &&
          featuredPost.cover.includes(".") &&
          !/\s/.test(featuredPost.cover);

        return (
          <div style={{ maxWidth: "1140px", margin: "0 auto 2rem", padding: "0 1.25rem" }}>
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="pcard"
              style={{
                background:
                  "linear-gradient(135deg, rgba(249,115,22,0.1) 0%, rgba(220,38,38,0.05) 100%)",
                border: "1px solid rgba(249,115,22,0.28)",
                padding: "2rem",
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) auto",
                gap: "1.75rem",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: cs.bg,
                    color: cs.accent,
                    padding: "0.26rem 0.75rem",
                    borderRadius: "12px",
                    fontSize: "0.7rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "0.9rem",
                  }}
                >
                  ✦ Featured · {featuredPost.category}
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.35rem, 3vw, 2rem)",
                    fontWeight: 800,
                    color: "#fff",
                    lineHeight: 1.25,
                    margin: "0 0 0.85rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {featuredPost.title}
                </h2>
                <p
                  style={{
                    color: "#cbd5e1",
                    fontSize: "0.96rem",
                    lineHeight: 1.7,
                    margin: "0 0 1.25rem",
                  }}
                >
                  {featuredPost.excerpt}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.75rem 1.5rem",
                    color: "#94a3b8",
                    fontSize: "0.82rem",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: "#fb923c", fontWeight: 600 }}>
                    ✍ {featuredPost.author}
                  </span>
                  <span>{featuredPost.date}</span>
                  <span>{featuredPost.readTime} read</span>
                  <span className="read-arrow">Read Featured →</span>
                </div>
              </div>

              <div
                style={{
                  width: "140px",
                  height: "140px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                {isImageCover ? (
                  <Image
                    src={`/blogs/${featuredPost.cover}`}
                    alt={featuredPost.title}
                    width={140}
                    height={140}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    priority
                  />
                ) : (
                  <span aria-hidden="true" style={{ fontSize: "3.2rem", color: cs.accent }}>
                    {featuredPost.cover || "⚡"}
                  </span>
                )}
              </div>
            </Link>
          </div>
        );
      })()}

      <section
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          padding: "0 1.25rem 2.5rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.4rem",
        }}
      >
        {visiblePosts.length === 0 ? (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "4rem 1.5rem",
              color: "#94a3b8",
              background: "rgba(255,255,255,0.02)",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div style={{ fontSize: "2.4rem", marginBottom: "0.75rem" }}>📝</div>
            <p style={{ margin: 0 }}>
              {initialPosts.length === 0
                ? "No articles published yet."
                : "No articles found in this category yet."}
            </p>
          </div>
        ) : (
          visiblePosts.map((post) => <PostCard key={post.slug} post={post} />)
        )}
      </section>
    </>
  );
}
