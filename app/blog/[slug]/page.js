import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Script from "next/script";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import html from "remark-html";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterBox from "@/components/NewsletterBox";
import MidArticleCta from "@/components/MidArticleCta";
import { getAllSlugs, getPostBySlug, getPostSummaries } from "@/lib/posts";
import { siteConfig, CATEGORY_STYLES } from "@/lib/site";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

function makeSeoTitle(rawTitle, maxLen = 68) {
  const t = String(rawTitle || "").replace(/\s+/g, " ").trim();
  if (t.length <= maxLen) return t;
  const candidates = [];
  for (const sep of [" — ", " – ", ": ", " - ", " | "]) {
    let idx = t.indexOf(sep);
    while (idx !== -1) {
      const part = t.slice(0, idx).trim();
      if (part.length >= 26 && part.length <= maxLen) {
        candidates.push(part);
      }
      idx = t.indexOf(sep, idx + 1);
    }
  }
  if (candidates.length > 0) {
    candidates.sort((a, b) => b.length - a.length);
    return candidates[0];
  }
  return t.slice(0, maxLen).replace(/\s+\S*$/, "").replace(/[\s—–:\-|,&]+$/, "").trim() || t.slice(0, maxLen).trim();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description = post.metaDescription || post.excerpt || siteConfig.description;
  const seoTitle = post.seoTitle ? makeSeoTitle(post.seoTitle, 68) : makeSeoTitle(post.title, 68);
  const isImageCover =
    typeof post.cover === "string" &&
    post.cover.includes(".") &&
    !/\s/.test(post.cover);
  const ogImageUrl = isImageCover
    ? `${siteConfig.url}/blogs/${post.cover}`
    : `${siteConfig.url}${siteConfig.ogImage}`;
  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title: { absolute: seoTitle },
    description,
    keywords: Array.isArray(post.tags) && post.tags.length > 0 ? post.tags : siteConfig.keywords,
    authors: [{ name: post.author }],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.title,
      description,
      publishedTime: post.date || undefined,
      authors: [post.author],
      images: [{ url: ogImageUrl, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [ogImageUrl],
    },
  };
}

function preprocessMarkdown(raw) {
  return (raw || "")
    .normalize("NFC")
    .replace(/^- \[ \] /gm, "- ☐ ")
    .replace(/^- \[x\] /gim, "- ☑ ");
}

function normalizeHeadingText(str) {
  return String(str || "")
    .replace(/<[^>]+>/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function renderMarkdown(raw, pageTitle = "") {
  const cleaned = preprocessMarkdown(raw);
  const processed = await remark().use(remarkGfm).use(html, { sanitize: true }).process(cleaned);
  let out = processed.toString();

  // Guarantee a single <h1> per page (the hero renders post.title as <h1>).
  // Drop a leading body <h1> if it duplicates post.title; demote all other body <h1>s to <h2>.
  const normPageTitle = normalizeHeadingText(pageTitle);
  let checkedFirstH1 = false;
  out = out.replace(/<h1(\b[^>]*)>([\s\S]*?)<\/h1>/gi, (_, attrs, inner) => {
    if (!checkedFirstH1) {
      checkedFirstH1 = true;
      const normInner = normalizeHeadingText(inner);
      if (normPageTitle && (normInner === normPageTitle || normInner.startsWith(normPageTitle.slice(0, 28)) || normPageTitle.startsWith(normInner.slice(0, 28)))) {
        return "";
      }
    }
    return `<h2${attrs}>${inner}</h2>`;
  });

  return out;
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const contentHtml = await renderMarkdown(post.content, post.title);
  const headingMatches = [...contentHtml.matchAll(/<h2[^>]*>/gi)];
  const hasMidSplit = headingMatches.length >= 3;
  const splitIndex = hasMidSplit ? headingMatches[2].index : -1;
  const firstHalfHtml = hasMidSplit ? contentHtml.slice(0, splitIndex) : contentHtml;
  const secondHalfHtml = hasMidSplit ? contentHtml.slice(splitIndex) : "";
  const cs = CATEGORY_STYLES[post.category] || {
    accent: "#f97316",
    bg: "rgba(249,115,22,0.12)",
  };
  const isImageCover =
    typeof post.cover === "string" &&
    post.cover.includes(".") &&
    !/\s/.test(post.cover);
  const absoluteImage = isImageCover
    ? `${siteConfig.url}/blogs/${post.cover}`
    : `${siteConfig.url}${siteConfig.ogImage}`;
  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;

  const relatedPosts = getPostSummaries()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    datePublished: post.date || undefined,
    dateModified: post.date || undefined,
    image: absoluteImage,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteConfig.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />

      <main>
        <article
          style={{
            maxWidth: "780px",
            margin: "0 auto",
            padding: "3rem 1.25rem 2rem",
          }}
        >
          <nav
            aria-label="Breadcrumb"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px",
              marginBottom: "1.75rem",
              fontSize: "0.84rem",
              color: "#94a3b8",
            }}
          >
            <Link href="/" style={{ color: "#fb923c", textDecoration: "none" }}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" style={{ color: "#fb923c", textDecoration: "none" }}>
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/blog?category=${encodeURIComponent(post.category)}`}
              style={{ color: cs.accent, textDecoration: "none" }}
            >
              {post.category}
            </Link>
          </nav>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: cs.bg,
              color: cs.accent,
              padding: "0.3rem 0.9rem",
              borderRadius: "20px",
              fontSize: "0.72rem",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "1.2rem",
              border: `1px solid ${cs.accent}44`,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: cs.accent,
                display: "inline-block",
              }}
            />
            {post.category}
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.85rem, 4.2vw, 2.75rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.2,
              margin: "0 0 1.2rem",
              letterSpacing: "-0.03em",
            }}
          >
            {post.title}
          </h1>

          <div
            style={{
              display: "flex",
              gap: "0.6rem 1.5rem",
              flexWrap: "wrap",
              fontSize: "0.86rem",
              color: "#94a3b8",
              marginBottom: "2.25rem",
              paddingBottom: "1.5rem",
              borderBottom: "1px solid rgba(249,115,22,0.35)",
            }}
          >
            <span style={{ color: "#fb923c", fontWeight: 600 }}>✍ {post.author}</span>
            {post.date && <span>📅 {post.date}</span>}
            <span>⏱ {post.readTime} read</span>
          </div>

          <div
            style={{
              textAlign: "center",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "18px",
              padding: isImageCover ? "0.75rem" : "2rem",
              marginBottom: "2.5rem",
              overflow: "hidden",
            }}
          >
            {isImageCover ? (
              <Image
                src={`/blogs/${post.cover}`}
                alt={post.title}
                width={1200}
                height={630}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "12px",
                  display: "block",
                }}
                priority
                sizes="(max-width: 768px) 100vw, 760px"
              />
            ) : (
              <div
                aria-hidden="true"
                style={{
                  fontSize: "3.75rem",
                  lineHeight: 1,
                  color: cs.accent,
                  textShadow: `0 0 36px ${cs.accent}55`,
                }}
              >
                {post.cover || "⚡"}
              </div>
            )}
          </div>

          <div
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: firstHalfHtml }}
          />

          <MidArticleCta slug={slug} />

          {secondHalfHtml && (
            <div
              className="article-prose"
              dangerouslySetInnerHTML={{ __html: secondHalfHtml }}
            />
          )}

          {process.env.NEXT_PUBLIC_ENABLE_EZOIC === "true" && (
            <>
              <div id="ezoic-pub-ad-placeholder-101" />
              <div id="ezoic-pub-ad-placeholder-102" />
              <div id="ezoic-pub-ad-placeholder-103" />
              <Script id="ezoic-show-ads" strategy="afterInteractive">
                {`
                  window.ezstandalone = window.ezstandalone || {};
                  window.ezstandalone.cmd = window.ezstandalone.cmd || [];
                  window.ezstandalone.cmd.push(function() {
                    if (typeof ezstandalone.showAds === "function") {
                      ezstandalone.showAds(101, 102, 103);
                    }
                  });
                `}
              </Script>
            </>
          )}

          {Array.isArray(post.tags) && post.tags.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginTop: "2.5rem",
                paddingTop: "1.5rem",
                borderTop: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "0.28rem 0.7rem",
                    borderRadius: "8px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#cbd5e1",
                    fontSize: "0.78rem",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div
            style={{
              marginTop: "2.5rem",
              padding: "1.5rem",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(249,115,22,0.28)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <div style={{ maxWidth: "460px" }}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "#fff",
                  marginBottom: "0.3rem",
                }}
              >
                Written by {post.author}
              </div>
              <div style={{ color: "#cbd5e1", fontSize: "0.88rem", lineHeight: 1.6 }}>
                Practical AI guides & workflows for Indian professionals at{" "}
                {siteConfig.name}. Free tools ke liye{" "}
                <Link href="/ai-tools" style={{ color: "#fb923c", textDecoration: "underline" }}>
                  AI Tools Directory
                </Link>{" "}
                dekho, ya{" "}
                <Link href="/prompts" style={{ color: "#fb923c", textDecoration: "underline", fontWeight: 600 }}>
                  1,000 AI Prompts Playbook (₹{siteConfig.ebook.priceInr})
                </Link>{" "}
                download karo.
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
              <Link
                href="/prompts"
                style={{
                  background: "linear-gradient(135deg, #f97316, #ea580c)",
                  color: "#fff",
                  padding: "0.6rem 1.15rem",
                  borderRadius: "8px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  textDecoration: "none",
                }}
              >
                1,000 Prompts (₹{siteConfig.ebook.priceInr}) →
              </Link>
              {relatedPosts[0] && (
                <Link
                  href={`/blog/${relatedPosts[0].slug}`}
                  className="read-arrow"
                  style={{ padding: "0.6rem 1.15rem", fontSize: "0.82rem" }}
                >
                  Next Guide →
                </Link>
              )}
              <Link
                href="/blog"
                className="read-arrow"
                style={{ padding: "0.6rem 1.15rem", fontSize: "0.82rem" }}
              >
                All Articles
              </Link>
            </div>
          </div>

          <NewsletterBox compact />
        </article>

        {relatedPosts.length > 0 && (
          <section
            style={{
              maxWidth: "1000px",
              margin: "2rem auto 0",
              padding: "0 1.25rem 2rem",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.35rem",
                fontWeight: 800,
                color: "#fff",
                margin: "0 0 1.25rem",
              }}
            >
              More in {post.category}
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "1.15rem",
              }}
            >
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="blog-card"
                  style={{ padding: "1.2rem" }}
                >
                  <div
                    style={{
                      color: cs.accent,
                      fontSize: "0.7rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {rp.category}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "#f1f5f9",
                      margin: "0 0 0.55rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {rp.title}
                  </h3>
                  <div style={{ color: "#94a3b8", fontSize: "0.78rem", marginTop: "auto" }}>
                    {rp.date} · {rp.readTime} read
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
