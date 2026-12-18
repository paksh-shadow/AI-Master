import { getPostBySlug } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import Image from "next/image";
import Script from "next/script";

// Ensure proper UTF-8 encoding for special characters
function normalizeUnicode(text) {
  return text.normalize("NFC");
}

const catStyle = {
  "AI Tools":   { accent: "#f97316", bg: "rgba(249,115,22,0.12)" },
  Tutorials:    { accent: "#22d3ee", bg: "rgba(34,211,238,0.12)" },
  "AI Agents":  { accent: "#f472b6", bg: "rgba(244,114,182,0.12)" },
  "Cyber Security": { accent: "#e11d48", bg: "rgba(225,29,72,0.12)" },
  "Deep Dive":    { accent: "#a78bfa", bg: "rgba(167,139,250,0.12)" },
  "AI Business":{ accent: "#f97316", bg: "rgba(249,115,22,0.12)" },
  Education:    { accent: "#34d399", bg: "rgba(52,211,153,0.12)" },
};

function formatContent(content) {
  // Normalize unicode to handle proper UTF-8 character rendering
  const normalized = normalizeUnicode(content || "");
  // Replace any **bold** patterns with plain text (remove asterisks entirely)
  const clean = normalized.replace(/\*\*([^*]+)\*\*/g, '$1');
  return clean.split("\n\n").map((p, i) => {
    // Check if line starts with ## for heading
    if (p.startsWith("## ")) {
      const headingText = p.substring(3).trim();
      return (
        <div key={i} style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.3rem", fontWeight: 800, color: "#fff", marginBottom: "0.5rem", letterSpacing: "-0.03em" }}>
            {headingText}
          </h2>
        </div>
      );
    }
    // Check if line starts with - for bullet list (no asterisks)
    if (p.startsWith("- ")) {
      const bulletText = p.substring(2).trim();
      return (
        <div key={i} style={{ marginBottom: "2rem", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: 3, height: "1em", background: "#f97316", borderRadius: 2, display: "inline-block", flexShrink: 0 }} />
          <span style={{ color: "#f97316", fontFamily: "'Syne', sans-serif", fontSize: "0.95rem", fontWeight: 700 }}>{bulletText}</span>
        </div>
      );
    }
    return <p key={i} style={{ lineHeight: 1.9, color: "#94a3b8", marginBottom: "1.5rem", fontFamily: "'Outfit', sans-serif" }}>{p}</p>;
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return <div style={{ padding: "4rem", textAlign: "center", color: "#fff", background: "#05070f", minHeight: "100vh" }}>Post not found</div>;
  }

  const cs = catStyle[post.category] || { accent: "#f97316", bg: "rgba(249,115,22,0.1)" };
  // Determine if this is a Cyber Security post for full-page theming
  const isCyberSec = post.category === "Cyber Security";
  // Cyber Security theme colors - rose pink palette
  const cyberSecTheme = isCyberSec ? {
    articleBg: "rgba(225,29,72,0.08)",
    navBg: "rgba(5,7,15,0.98)",
    borderColor: "#e11d48",
    highlightColor: "#e11d48",
    textColor: "#fff",
  } : null;

  return (
    <div style={{ minHeight: "100vh", background: isCyberSec ? "rgba(5,7,15,0.98)" : "#05070f", color: isCyberSec ? "#fff" : "#fff", width: "100%", overflowX: "hidden" }} className={isCyberSec ? "cybersec-mode" : undefined}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Outfit:wght=400;500;600&display=swap');
        * { box-sizing: border-box; }
        html, body { overflow-x: hidden !important; }
        :root {
          --bg-primary: #05070f;
          --bg-secondary: #0a0c12;
          --accent: #f97316;
          --accent-alt: #e11d48;
          --text: #fff;
          --text-muted: #64748b;
          --card-bg: rgba(255,255,255,0.03);
          --border: rgba(255,255,255,0.05);
        }
        .cybersec-mode {
          --bg-primary: #080a0f;
          --bg-secondary: #0e1117;
          --accent: #e11d48;
          --accent-alt: #ff44cc;
          --card-bg: rgba(225,29,72,0.05);
        }
        html.cybersec-mode body { background: var(--bg-primary) !important; }
        html.cybersec-mode .article-container { background: var(--card-bg) !important; }
        .back-btn:hover { background: rgba(225,29,72,0.2) !important; color: #fff !important; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ background: isCyberSec ? "rgba(8,10,15,0.97)" : "rgba(5,7,15,0.97)", borderBottom: isCyberSec ? "1px solid rgba(225,29,72,0.18)" : "1px solid rgba(249,115,22,0.18)", backdropFilter: isCyberSec ? "blur(16px)" : "blur(16px)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 1.5rem", height: "64px" }}>
          <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: 34, height: 34, borderRadius: "9px", background: "linear-gradient(135deg, #f97316, #dc2626)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>⚡</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.2rem", color: "#fff", letterSpacing: "-0.02em" }}>{siteConfig.name}</span>
          </a>
          <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
            <a href="/" style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.88rem", fontWeight: 600, color: "#f97316", textDecoration: "none", letterSpacing: "0.02em", borderBottom: "2px solid #f97316", paddingBottom: "2px" }}>Home</a>
            <a href="/blog" style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.88rem", fontWeight: 600, color: "rgba(255,255,255,0.6)", textDecoration: "none", letterSpacing: "0.02em", borderBottom: "2px solid transparent", paddingBottom: "2px" }}>Blogs</a>
          </div>
        </div>
      </nav>

      <article style={{ maxWidth: "780px", margin: "0 auto", padding: "4rem 2rem 2rem" }} className={isCyberSec ? "cybersec-mode" : undefined}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2rem", fontFamily: "'Outfit', sans-serif", fontSize: "0.82rem", color: "#334155" }}>
          <a href="/" style={{ cursor: "pointer", color: "#f97316", textDecoration: "none" }}>Home</a>
          <span>/</span>
          <span style={{ color: cs.accent }}>{post.category}</span>
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: isCyberSec ? "rgba(225,29,72,0.12)" : cs.bg, color: isCyberSec ? "#e11d48" : cs.accent, padding: "0.3rem 0.9rem", borderRadius: "20px", fontSize: "0.72rem", fontFamily: "'Syne', sans-serif", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.25rem", border: `1px solid ${isCyberSec ? "#e11d48" : cs.accent}40` }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: isCyberSec ? "#e11d48" : cs.accent, display: "inline-block" }} />
          {post.category}
        </div>

        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: "1.25rem", letterSpacing: "-0.03em" }}>{post.title}</h1>

        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", fontFamily: "'Outfit', sans-serif", fontSize: "0.82rem", color: "#334155", marginBottom: "2.5rem", paddingBottom: "2rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <span style={{ color: "#f97316", fontWeight: 600 }}>✍ {post.author}</span>
          <span>📅 {post.date}</span>
          <span>⏱ {post.readTime} read</span>
        </div>

        <div style={{ textAlign: "center", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "1.5rem", marginBottom: "3rem" }}>
          {post.cover && post.cover.includes('.') ? (
            <Image
              src={`/blogs/${post.cover}`}
              alt={post.title}
              width={1200}
              height={630}
              style={{ maxWidth: "100%", height: "auto", borderRadius: "12px", display: "block", margin: "0 auto" }}
              priority
              sizes="(max-width: 768px) 100vw, 780px"
            />
          ) : (
            <div style={{ fontSize: "4rem", lineHeight: 1, color: "#f97316", textShadow: "0 0 40px rgba(249,115,22,0.4)" }}>
              {post.cover}
            </div>
          )}
        </div>

        <a href={`https://aimasterblog.in/blog/${post.slug}`} rel="canonical" style={{ display: "none" }} />
        <div>{formatContent(post.content || "")}</div>

        {/* Ezoic Ad Placements - Placement IDs approach; disabled by default */}
        {process.env.NEXT_PUBLIC_ENABLE_EZOIC && (
          <>
            <div id="ezoic-pub-ad-placeholder-101"></div>
            <div id="ezoic-pub-ad-placeholder-102"></div>
            <div id="ezoic-pub-ad-placeholder-103"></div>

            {/* Ezoic Ads Script - shows ads in all placeholder divs */}
            <Script
              src="//www.ezojs.com/ezoic/sa.min.js"
              strategy="afterInteractive"
            />
            <Script
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: 'window.ezstandalone = window.ezstandalone || {}; window.ezstandalone.cmd = window.ezstandalone.cmd || []; if (window.ezstandalone && window.ezstandalone.cmd) { window.ezstandalone.cmd.push(function() { ezstandalone.showAds(101, 102, 103); }); }'
              }}
            />
          </>
        )}

        {/* Article JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.excerpt || (post.content ? post.content.substring(0, 200) : ""),
              author: {
                "@type": "Organization",
                name: siteConfig.name,
              },
              datePublished: post.date,
              dateModified: post.date,
              image: post.cover && post.cover.includes('.') ? `/blogs/${post.cover}` : undefined,
              publisher: {
                "@type": "Organization",
                name: siteConfig.name,
                url: siteConfig.url,
              },
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `${siteConfig.url}/blog/${post.slug}`,
              },
            }),
          }}
        />

        {/* BreadcrumbList JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  position: 1,
                  item: {
                    "@id": siteConfig.url,
                    "name": "Home",
                  },
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  item: {
                    "@id": `${siteConfig.url}/blog`,
                    "name": "Blog",
                  },
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  item: {
                    "@id": `${siteConfig.url}/blog/${post.slug}`,
                    "name": post.title,
                  },
                },
              ],
            }),
          }}
        />

        <a href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: isCyberSec ? "rgba(225,29,72,0.1)" : "rgba(249,115,22,0.1)", border: isCyberSec ? "1px solid #e11d48" : "1px solid rgba(249,115,22,0.35)", color: isCyberSec ? "#e11d48" : "#f97316", padding: "0.7rem 1.6rem", borderRadius: "10px", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", transition: "all 0.2s" }}>← Back to Articles</a>
      </article>

      <footer style={{ background: "#030508", borderTop: "1px solid rgba(249,115,22,0.12)", padding: "3.5rem 2.5rem 2rem", marginTop: "5rem" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: 32, height: 32, borderRadius: "8px", background: "linear-gradient(135deg, #f97316, #dc2626)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>⚡</div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.15rem", color: "#fff" }}>{siteConfig.name}</span>
          </div>
          <p style={{ color: "#334155", fontSize: "0.85rem", lineHeight: 1.75, maxWidth: "280px", fontFamily: "'Outfit', sans-serif" }}>Your daily source for AI news, tool reviews, and in-depth tutorials.</p>
          <div style={{ display: "flex", gap: "12px", marginTop: "1.25rem" }}>
            {[
              { label: "Instagram", href: "https://instagram.com/aimasterblog", svg: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
              { label: "X", href: "https://x.com/", svg: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
              { label: "LinkedIn", href: "https://www.linkedin.com/", svg: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              { label: "YouTube", href: "https://www.youtube.com/", svg: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{ width: 34, height: 34, borderRadius: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", textDecoration: "none", transition: "color 0.2s" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={s.svg} /></svg>
              </a>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.5rem" }}>
            <div style={{ color: "#475569", fontSize: "0.8rem", fontFamily: "'Outfit', sans-serif" }}>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
