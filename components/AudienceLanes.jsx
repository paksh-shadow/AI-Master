import Link from "next/link";

const LANES = [
  {
    id: "students",
    badge: "Students & Freshers",
    title: "₹0 Tools Se Job Ready Bano",
    desc: "Resume, mock interviews, prompt basics aur daily AI study system — sab free tiers se shuru.",
    accent: "#34d399",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.32)",
    picks: [
      { slug: "ai-se-job-2027-freshers-guide", label: "AI Se Job Kaise Payen 2027" },
      { slug: "fourth-post", label: "ChatGPT Se Professional Resume" },
    ],
  },
  {
    id: "freelancers",
    badge: "Freelancers & Creators",
    title: "Client Work 2x Fast Ship Karo",
    desc: "Invoicing templates, AI agents, vibe coding aur micro-SaaS guides — Indian pricing ke saath.",
    accent: "#fb923c",
    bg: "rgba(249,115,22,0.09)",
    border: "rgba(249,115,22,0.34)",
    picks: [
      { slug: "ai-powered-invoicing-templates-indian-freelancers", label: "AI Invoicing Templates (India)" },
      { slug: "best-ai-agents-indian-freelancers-2027", label: "Best AI Agents for Freelancers" },
    ],
  },
  {
    id: "business",
    badge: "Small Business Owners",
    title: "WhatsApp, Budget & Ops Automate",
    desc: "Automated WhatsApp replies, smart tool budgets, aur practical non-tech workflows jo time bachayein.",
    accent: "#60a5fa",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.32)",
    picks: [
      { slug: "ai-powered-whatsapp-automated-replies-indian-small-businesses", label: "WhatsApp Auto-Replies Guide" },
      { slug: "chatgpt-vs-claude-vs-gemini-india-pricing-2027", label: "ChatGPT vs Claude vs Gemini (INR)" },
    ],
  },
];

export default function AudienceLanes() {
  return (
    <section
      aria-label="Choose your AI learning path"
      style={{
        maxWidth: "1140px",
        margin: "0 auto 2.5rem",
        padding: "0 1.25rem",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "0.75rem",
          marginBottom: "1.15rem",
        }}
      >
        <div>
          <div
            style={{
              color: "#fb923c",
              fontFamily: "var(--font-display)",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "0.3rem",
            }}
          >
            Start Here — Apna Path Chuno
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.3rem, 2.8vw, 1.75rem)",
              fontWeight: 800,
              color: "#fff",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Naye Ho? Seedha Apne Kaam Ke Guides Padho
          </h2>
        </div>
        <Link
          href="/start-here"
          style={{
            color: "#fb923c",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "0.86rem",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Complete Start Here Roadmap →
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: "1rem",
        }}
      >
        {LANES.map((lane) => (
          <div
            key={lane.id}
            style={{
              display: "flex",
              flexDirection: "column",
              background: lane.bg,
              border: `1px solid ${lane.border}`,
              borderRadius: "16px",
              padding: "1.35rem",
              gap: "0.7rem",
            }}
          >
            <span
              style={{
                alignSelf: "flex-start",
                fontSize: "0.7rem",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: lane.accent,
              }}
            >
              {lane.badge}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.12rem",
                fontWeight: 800,
                color: "#fff",
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {lane.title}
            </h3>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "0.86rem",
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              {lane.desc}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.42rem", marginTop: "0.15rem" }}>
              {lane.picks.map((pick) => (
                <Link
                  key={pick.slug}
                  href={`/blog/${pick.slug}`}
                  style={{
                    color: "#f1f5f9",
                    fontSize: "0.83rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    padding: "0.48rem 0.7rem",
                    borderRadius: "9px",
                    background: "rgba(5,7,15,0.48)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  → {pick.label}
                </Link>
              ))}
            </div>
            <Link
              href={`/start-here#${lane.id}`}
              style={{
                marginTop: "auto",
                paddingTop: "0.35rem",
                color: lane.accent,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "0.8rem",
                textDecoration: "none",
              }}
            >
              Full {lane.badge} Track →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
