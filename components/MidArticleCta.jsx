import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function MidArticleCta({ slug = "" }) {
  const isPricingPost = slug === "chatgpt-vs-claude-vs-gemini-india-pricing-2027";

  return (
    <aside
      aria-label="Recommended AI Toolkit"
      style={{
        margin: "2.25rem 0",
        padding: "1.35rem 1.4rem",
        borderRadius: "16px",
        background:
          "linear-gradient(135deg, rgba(249,115,22,0.12) 0%, rgba(15,23,42,0.92) 70%)",
        border: "1px solid rgba(249,115,22,0.38)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
      }}
    >
      <div style={{ flex: "1 1 280px", minWidth: 0 }}>
        <div
          style={{
            color: "#fb923c",
            fontFamily: "var(--font-display)",
            fontSize: "0.7rem",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.09em",
            marginBottom: "0.35rem",
          }}
        >
          {isPricingPost
            ? "Paid Plan Se Pehle Ye Try Karo"
            : "Is Guide Ko Actionable Banao"}
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "1.08rem",
            color: "#fff",
            lineHeight: 1.3,
            marginBottom: "0.3rem",
          }}
        >
          {isPricingPost
            ? `₹1,999/mo Plan Lene Se Pehle — 1,000 Copy-Paste Prompts (₹${siteConfig.ebook.priceInr})`
            : `The 1,000 AI Prompts Playbook — Just ₹${siteConfig.ebook.priceInr} (One-Time)`}
        </div>
        <p
          style={{
            color: "#cbd5e1",
            fontSize: "0.84rem",
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          {isPricingPost
            ? "ChatGPT, Claude, aur Gemini ke Free plans se hi 2x better output nikalo — 93-page PDF, 10 color-coded chapters."
            : "10 color-coded chapters covering Career, Freelancing, Coding, Marketing & Business — works on ChatGPT, Claude & Gemini."}
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
        <Link
          href="/prompts"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "0.68rem 1.2rem",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #f97316, #ea580c)",
            color: "#fff",
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "0.84rem",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Get Playbook (₹{siteConfig.ebook.priceInr}) →
        </Link>
        <a
          href="#newsletter"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "0.68rem 1rem",
            borderRadius: "10px",
            background: "rgba(16,185,129,0.14)",
            border: "1px solid rgba(16,185,129,0.4)",
            color: "#34d399",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "0.82rem",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Free Starter PDF ↓
        </a>
      </div>
    </aside>
  );
}
