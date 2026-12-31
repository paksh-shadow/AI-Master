import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPostSummaries } from "@/lib/posts";
import { siteConfig, CATEGORIES } from "@/lib/site";

export const metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, our mission, our authors, and why we make AI practical in Hinglish & English.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const articleCount = getPostSummaries().length;

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />

      <main>
        <section
          style={{
            padding: "4.5rem 1.25rem 3rem",
            textAlign: "center",
            background:
              "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(249,115,22,0.14) 0%, transparent 72%)",
          }}
        >
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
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
                fontSize: "0.72rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}
            >
              Our Story
            </div>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.6rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.04em",
                margin: "0 0 1.2rem",
              }}
            >
              We Are{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #f97316, #ef4444)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {siteConfig.name}
              </span>
            </h1>

            <p style={{ color: "#cbd5e1", fontSize: "1.05rem", lineHeight: 1.8, margin: 0 }}>
              We are a team of AI enthusiasts, developers, and writers on a mission to make
              Artificial Intelligence simple, practical, and accessible for everyone.
            </p>
          </div>
        </section>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "1px",
            maxWidth: "900px",
            margin: "0 auto 4rem",
            padding: "0 1.25rem",
          }}
        >
          {[
            { num: `${articleCount}+`, label: "Articles Published" },
            { num: "2", label: "Authors" },
            { num: `${CATEGORIES.length}`, label: "Topics Covered" },
            { num: "2025", label: "Founded" },
          ].map(({ num, label }) => (
            <div
              key={label}
              style={{
                padding: "1.75rem 1rem",
                textAlign: "center",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(249,115,22,0.16)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "#f97316",
                  marginBottom: "0.3rem",
                }}
              >
                {num}
              </div>
              <div style={{ color: "#94a3b8", fontSize: "0.84rem" }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 1.25rem 3rem" }}>
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(249,115,22,0.08), rgba(220,38,38,0.04))",
              border: "1px solid rgba(249,115,22,0.22)",
              borderRadius: "20px",
              padding: "2.25rem",
              marginBottom: "3.5rem",
            }}
          >
            <div
              style={{
                color: "#fb923c",
                fontSize: "0.72rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "0.8rem",
              }}
            >
              Our Mission
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
                fontWeight: 800,
                color: "#fff",
                margin: "0 0 1rem",
              }}
            >
              Making AI Knowledge Free &amp; Accessible
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "0.98rem", lineHeight: 1.85, margin: 0 }}>
              The AI revolution is happening right now, but jargon-heavy research papers and
              expensive courses create unnecessary barriers. At {siteConfig.name}, we break
              down AI concepts into clear, actionable guides in easy Hindi + English — for
              students, freelancers, developers, and working professionals across India.
            </p>
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.6rem",
              fontWeight: 800,
              color: "#fff",
              margin: "0 0 1.25rem",
            }}
          >
            What We Stand For
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1rem",
              marginBottom: "3.5rem",
            }}
          >
            {[
              {
                icon: "🔍",
                title: "Accuracy First",
                desc: "Every article focuses on practical truth and avoids exaggerated AI hype.",
              },
              {
                icon: "💡",
                title: "Practical Focus",
                desc: "Real tools, real workflows, and actionable steps you can apply today.",
              },
              {
                icon: "🌍",
                title: "Open Access",
                desc: "Quality AI learning should stay accessible — all articles are free.",
              },
              {
                icon: "⚡",
                title: "Always Current",
                desc: "We keep updating topics to cover new AI models, agents, and best practices.",
              },
              {
                icon: "🤝",
                title: "Community Driven",
                desc: "Reader questions and real Indian work contexts shape what we publish.",
              },
              {
                icon: "🧠",
                title: "Depth Over Hype",
                desc: "Clear explanations backed by real workflows instead of empty buzzwords.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "14px",
                  padding: "1.5rem",
                }}
              >
                <div style={{ fontSize: "1.7rem", marginBottom: "0.7rem" }}>{icon}</div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#fff",
                    margin: "0 0 0.45rem",
                  }}
                >
                  {title}
                </h3>
                <p style={{ color: "#94a3b8", fontSize: "0.88rem", lineHeight: 1.7, margin: 0 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.6rem",
              fontWeight: 800,
              color: "#fff",
              margin: "0 0 0.4rem",
            }}
          >
            Editorial &amp; Fact-Checking Policy
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "0.92rem", margin: "0 0 1.25rem" }}>
            How we verify claims, label AI-assisted work, and keep guides honest.
          </p>

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(56,189,248,0.22)",
              borderRadius: "16px",
              padding: "1.75rem",
              marginBottom: "3.5rem",
              display: "grid",
              gap: "0.9rem",
            }}
          >
            <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
              <strong style={{ color: "#fff" }}>Primary sources first:</strong> Pricing, storage
              limits, GST rules, model launches, and policy status are checked against official
              vendor pages, government releases (such as PIB / MyGov), and peer-reviewed journals
              before publication.
            </p>
            <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
              <strong style={{ color: "#fff" }}>Draft vs. law clarity:</strong> We explicitly
              separate active laws, regulatory recommendations, lawsuits, and research papers so
              readers never mistake a proposal for an enacted rule.
            </p>
            <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
              <strong style={{ color: "#fff" }}>AI disclosure &amp; human review:</strong> AI
              tools assist our research structuring and drafting, while human editors verify
              facts, links, formatting, and final judgment. Health, legal, and finance articles
              always include clear educational disclaimers.
            </p>
            <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
              <strong style={{ color: "#fff" }}>Corrections:</strong> Spot an outdated price or
              factual error? Email{" "}
              <a href={`mailto:${siteConfig.email}`} style={{ color: "#fb923c" }}>
                {siteConfig.email}
              </a>{" "}
              and we will verify and update the article promptly.
            </p>
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.6rem",
              fontWeight: 800,
              color: "#fff",
              margin: "0 0 0.4rem",
            }}
          >
            Meet the Authors
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "0.92rem", margin: "0 0 1.5rem" }}>
            The people behind {siteConfig.name}.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "1.25rem",
              marginBottom: "3.5rem",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "1.8rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "14px",
                    background: "linear-gradient(135deg, #f97316, #dc2626)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                  }}
                >
                  👨‍💻
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      color: "#fff",
                    }}
                  >
                    Velqor
                  </div>
                  <div style={{ color: "#fb923c", fontSize: "0.75rem", fontWeight: 600 }}>
                    Lead Author
                  </div>
                </div>
              </div>
              <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.75, margin: 0 }}>
                AI builder and developer focused on LLMs, AI agents, Next.js apps, and practical
                automation workflows for Indian professionals.
              </p>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "1.8rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "14px",
                    background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                  }}
                >
                  🕶️
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      color: "#fff",
                    }}
                  >
                    Shadow Paksh
                  </div>
                  <div style={{ color: "#c4b5fd", fontSize: "0.75rem", fontWeight: 600 }}>
                    Contributing Author
                  </div>
                </div>
              </div>
              <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.75, margin: 0 }}>
                Writes about AI productivity, automation tools, student learning workflows, and
                the evolving AI ecosystem with a sharp, no-fluff approach.
              </p>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              background:
                "linear-gradient(135deg, rgba(249,115,22,0.08), rgba(220,38,38,0.05))",
              border: "1px solid rgba(249,115,22,0.22)",
              borderRadius: "20px",
              padding: "2.5rem 1.5rem",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.5rem",
                fontWeight: 800,
                margin: "0 0 0.7rem",
              }}
            >
              Start Reading
            </h2>
            <p style={{ color: "#cbd5e1", fontSize: "0.95rem", margin: "0 0 1.5rem" }}>
              Explore practical guides on AI tools, tutorials, and industry insights.
            </p>
            <div style={{ display: "flex", gap: "0.9rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/blog"
                style={{
                  background: "#f97316",
                  color: "#fff",
                  padding: "0.75rem 1.65rem",
                  borderRadius: "10px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                Browse All Posts →
              </Link>
              <Link
                href="/contact"
                style={{
                  border: "1px solid rgba(249,115,22,0.45)",
                  color: "#fb923c",
                  padding: "0.75rem 1.65rem",
                  borderRadius: "10px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
