"use client";

import { useState } from "react";
import Link from "next/link";
import { AFFILIATE_TOOLS } from "@/lib/affiliates";

const toolCategories = [
  "All",
  "Writing",
  "Image",
  "Coding",
  "Search",
  "Video",
  "Voice",
  "Productivity",
];

const roleOptions = [
  "All Roles",
  "Freelancer",
  "Student / Fresher",
  "Developer",
  "Small Business",
  "Content Creator",
  "Non-Tech",
];

const tools = [
  {
    name: "ChatGPT",
    emoji: "💬",
    category: "Writing",
    pricingType: "freemium",
    roles: ["Freelancer", "Student / Fresher", "Developer", "Small Business", "Content Creator", "Non-Tech"],
    description:
      "OpenAI ka all-rounder AI assistant — emails, summaries, coding help, aur Hinglish brainstorming ke liye.",
    url: "https://chat.openai.com",
    tags: ["Writing", "Coding", "Analysis"],
    accent: "#10b981",
  },
  {
    name: "Claude",
    emoji: "🧠",
    category: "Writing",
    pricingType: "freemium",
    roles: ["Freelancer", "Developer", "Non-Tech", "Student / Fresher"],
    description:
      "Anthropic ka AI assistant — lambe PDFs, structured writing, aur deep coding tasks ke liye top choice.",
    url: "https://claude.ai",
    tags: ["Writing", "Analysis", "Coding"],
    accent: "#f97316",
  },
  {
    name: "Gemini",
    emoji: "✨",
    category: "Writing",
    pricingType: "freemium",
    roles: ["Student / Fresher", "Small Business", "Non-Tech", "Content Creator"],
    description:
      "Google ka multimodal AI — Docs, Gmail, research aur Hindi-English live workflows ke liye best.",
    url: "https://gemini.google.com",
    tags: ["Writing", "Search", "Multimodal"],
    accent: "#3b82f6",
  },
  {
    name: "Midjourney",
    emoji: "🎨",
    category: "Image",
    pricingType: "paid",
    roles: ["Content Creator", "Freelancer", "Small Business"],
    description:
      "High-quality AI artwork aur campaign visuals generate karne ke liye popular creative tool.",
    url: "https://midjourney.com",
    tags: ["Art", "Design", "Creative"],
    accent: "#a78bfa",
  },
  {
    name: "DALL·E 3",
    emoji: "🖼️",
    category: "Image",
    pricingType: "freemium",
    roles: ["Content Creator", "Small Business", "Student / Fresher"],
    description:
      "Simple prompts se illustrations aur social media visuals banane ke liye easy-to-use image generator.",
    url: "https://openai.com/dall-e-3",
    tags: ["Image", "Design", "Creative"],
    accent: "#ec4899",
  },
  {
    name: "Adobe Firefly",
    emoji: "🔥",
    category: "Image",
    pricingType: "freemium",
    roles: ["Freelancer", "Content Creator", "Small Business"],
    description:
      "Commercial-friendly AI image tool jo Photoshop aur Adobe Creative Cloud ke saath integrate hota hai.",
    url: "https://firefly.adobe.com",
    tags: ["Image", "Design", "Commercial"],
    accent: "#f59e0b",
  },
  {
    name: "Cursor",
    emoji: "⚡",
    category: "Coding",
    pricingType: "freemium",
    roles: ["Developer", "Freelancer", "Student / Fresher"],
    description:
      "AI-powered code editor (VS Code based) — vibe coding, debugging, aur fast feature shipping ke liye.",
    url: "https://cursor.sh",
    tags: ["Coding", "VSCode", "Productivity"],
    accent: "#22d3ee",
  },
  {
    name: "GitHub Copilot",
    emoji: "🐙",
    category: "Coding",
    pricingType: "freemium",
    roles: ["Developer", "Student / Fresher"],
    description:
      "Editor ke andar direct code suggestions, tests, aur pull-request assistance dene wala AI pair programmer.",
    url: "https://github.com/features/copilot",
    tags: ["Coding", "Autocomplete", "GitHub"],
    accent: "#6366f1",
  },
  {
    name: "Perplexity AI",
    emoji: "🔍",
    category: "Search",
    pricingType: "freemium",
    roles: ["Student / Fresher", "Non-Tech", "Freelancer", "Small Business"],
    description:
      "AI search engine jo real-time citations aur sources ke saath clean summarized answers deta hai.",
    url: "https://perplexity.ai",
    tags: ["Search", "Research", "Real-time"],
    accent: "#14b8a6",
  },
  {
    name: "ElevenLabs",
    emoji: "🎙️",
    category: "Voice",
    pricingType: "freemium",
    roles: ["Content Creator", "Freelancer", "Small Business"],
    description:
      "YouTube Shorts, Reels, aur podcasts ke liye natural-sounding AI voiceover aur text-to-speech tool.",
    url: AFFILIATE_TOOLS.elevenlabs.url,
    isAffiliate: AFFILIATE_TOOLS.elevenlabs.isAffiliate,
    tags: ["Voice", "TTS", "Podcast"],
    accent: "#f43f5e",
  },
  {
    name: "Runway ML",
    emoji: "🎬",
    category: "Video",
    pricingType: "freemium",
    roles: ["Content Creator", "Freelancer"],
    description:
      "Text ya image se cinematic AI video clips aur smart editing workflows banane ke liye.",
    url: "https://runwayml.com",
    tags: ["Video", "Creative", "Editing"],
    accent: "#8b5cf6",
  },
  {
    name: "Notion AI",
    emoji: "📝",
    category: "Productivity",
    pricingType: "paid",
    roles: ["Freelancer", "Small Business", "Developer", "Student / Fresher"],
    description:
      "Notes, client wikis, project trackers aur meeting docs ko summarize aur organize karne ke liye.",
    url: AFFILIATE_TOOLS.notion.url,
    isAffiliate: AFFILIATE_TOOLS.notion.isAffiliate,
    tags: ["Notes", "Writing", "Productivity"],
    accent: "#94a3b8",
  },
  {
    name: "Ideogram",
    emoji: "🔤",
    category: "Image",
    pricingType: "freemium",
    roles: ["Content Creator", "Small Business", "Freelancer"],
    description:
      "Thumbnails, posters, aur social graphics me crisp readable text ke saath AI images banane ke liye.",
    url: "https://ideogram.ai",
    tags: ["Image", "Text-in-image", "Design"],
    accent: "#fb923c",
  },
  {
    name: "Otter.ai",
    emoji: "🦦",
    category: "Productivity",
    pricingType: "freemium",
    roles: ["Freelancer", "Small Business", "Non-Tech"],
    description:
      "Calls aur meetings ki auto transcription, summary, aur action-items list banane wala tool.",
    url: "https://otter.ai",
    tags: ["Meetings", "Transcription", "Notes"],
    accent: "#34d399",
  },
  {
    name: "Luma AI",
    emoji: "🎥",
    category: "Video",
    pricingType: "freemium",
    roles: ["Content Creator", "Freelancer"],
    description:
      "Realistic motion wale short AI videos aur product visuals tezi se create karne ke liye.",
    url: "https://lumalabs.ai",
    tags: ["Video", "3D", "Creative"],
    accent: "#e879f9",
  },
  {
    name: "Canva",
    emoji: "🧩",
    category: "Image",
    pricingType: "freemium",
    roles: ["Student / Fresher", "Freelancer", "Small Business", "Content Creator", "Non-Tech"],
    description:
      "ATS resumes, Instagram carousels, posters, aur AI Magic Studio templates ke liye beginner-friendly design tool.",
    url: AFFILIATE_TOOLS.canva.url,
    isAffiliate: AFFILIATE_TOOLS.canva.isAffiliate,
    tags: ["Design", "Templates", "Resume"],
    accent: "#06b6d4",
  },
  {
    name: "Hostinger",
    emoji: "🌐",
    category: "Productivity",
    pricingType: "paid",
    roles: ["Small Business", "Freelancer", "Developer", "Content Creator"],
    description:
      "Indian creators aur businesses ke liye fast web hosting, AI website builder, aur custom business email setup.",
    url: AFFILIATE_TOOLS.hostinger.url,
    isAffiliate: AFFILIATE_TOOLS.hostinger.isAffiliate,
    tags: ["Hosting", "Website", "India"],
    accent: "#8b5cf6",
  },
  {
    name: "Make.com",
    emoji: "⚙️",
    category: "Productivity",
    pricingType: "freemium",
    roles: ["Small Business", "Freelancer", "Developer"],
    description:
      "No-code automation hub — leads, WhatsApp/Sheets, Gmail aur AI APIs ko bina heavy code ke connect karo.",
    url: AFFILIATE_TOOLS.make.url,
    isAffiliate: AFFILIATE_TOOLS.make.isAffiliate,
    tags: ["Automation", "No-Code", "Workflows"],
    accent: "#d946ef",
  },
];

export default function AIToolsClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeRole, setActiveRole] = useState("All Roles");
  const [search, setSearch] = useState("");
  const [pricingFilter, setPricingFilter] = useState("All");

  const filtered = tools.filter((t) => {
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    const matchRole = activeRole === "All Roles" || t.roles.includes(activeRole);
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      t.roles.some((role) => role.toLowerCase().includes(q));
    const matchPricing =
      pricingFilter === "All" ||
      (pricingFilter === "Free" && t.pricingType === "freemium") ||
      (pricingFilter === "Paid" && t.pricingType === "paid");
    return matchCat && matchRole && matchSearch && matchPricing;
  });

  return (
    <>
      {/* Role Selector (Indian Job Roles) */}
      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          padding: "0 1.25rem 1.25rem",
        }}
      >
        <div
          style={{
            color: "#fb923c",
            fontFamily: "var(--font-display)",
            fontSize: "0.74rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: "0.6rem",
          }}
        >
          Apna Role Chuno
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {roleOptions.map((role) => (
            <button
              key={role}
              type="button"
              className="cpill"
              onClick={() => setActiveRole(role)}
              style={{
                padding: "0.48rem 1rem",
                borderRadius: "10px",
                background:
                  activeRole === role
                    ? "rgba(249,115,22,0.2)"
                    : "rgba(255,255,255,0.03)",
                color: activeRole === role ? "#fb923c" : "#cbd5e1",
                borderColor:
                  activeRole === role
                    ? "#f97316"
                    : "rgba(255,255,255,0.1)",
                fontFamily: "var(--font-display)",
                fontSize: "0.8rem",
                fontWeight: 700,
              }}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Search + Pricing */}
      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          padding: "0 1.25rem 1rem",
          display: "flex",
          flexWrap: "wrap",
          gap: "0.85rem",
          alignItems: "center",
        }}
      >
        <input
          type="search"
          aria-label="Search AI tools"
          placeholder="Search tools (e.g. coding, image, voice, student)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: "1 1 260px",
            padding: "0.75rem 1rem",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: "12px",
            color: "#fff",
            fontFamily: "var(--font-body)",
            fontSize: "0.94rem",
            outline: "none",
          }}
        />
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {["All", "Free", "Paid"].map((p) => (
            <button
              key={p}
              type="button"
              className="cpill"
              onClick={() => setPricingFilter(p)}
              style={{
                padding: "0.62rem 1.1rem",
                borderRadius: "10px",
                background:
                  pricingFilter === p
                    ? p === "Free"
                      ? "#10b981"
                      : p === "Paid"
                      ? "#ef4444"
                      : "#f97316"
                    : "rgba(255,255,255,0.04)",
                color: pricingFilter === p ? "#fff" : "#cbd5e1",
                fontFamily: "var(--font-display)",
                fontSize: "0.8rem",
                fontWeight: 700,
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          display: "flex",
          gap: "0.55rem",
          padding: "0 1.25rem 2rem",
          flexWrap: "wrap",
        }}
      >
        {toolCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="cpill"
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "0.45rem 1rem",
              borderRadius: "20px",
              background:
                activeCategory === cat ? "#f97316" : "rgba(255,255,255,0.04)",
              color: activeCategory === cat ? "#fff" : "#cbd5e1",
              fontFamily: "var(--font-display)",
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <section
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          padding: "0 1.25rem 3rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.35rem",
        }}
      >
        {filtered.length === 0 ? (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "4rem 1.5rem",
              color: "#94a3b8",
            }}
          >
            No tools found for this role/filter. Try clearing one filter.
          </div>
        ) : (
          filtered.map((tool) => (
            <div key={tool.name} className="blog-card" style={{ padding: 0 }}>
              <div
                style={{
                  background: `linear-gradient(135deg, ${tool.accent}22, rgba(5,7,15,0.9))`,
                  padding: "1.35rem",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: "12px",
                      background: `${tool.accent}22`,
                      border: `1px solid ${tool.accent}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.5rem",
                    }}
                  >
                    {tool.emoji}
                  </div>
                  <div>
                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        fontSize: "1.02rem",
                        color: "#fff",
                        margin: 0,
                      }}
                    >
                      {tool.name}
                    </h2>
                    <span
                      style={{
                        fontSize: "0.7rem",
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        color: tool.accent,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {tool.category}
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    padding: "0.22rem 0.65rem",
                    borderRadius: "8px",
                    background:
                      tool.pricingType === "freemium"
                        ? "rgba(16,185,129,0.16)"
                        : "rgba(239,68,68,0.16)",
                    color: tool.pricingType === "freemium" ? "#34d399" : "#f87171",
                    fontSize: "0.68rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                  }}
                >
                  {tool.pricingType === "freemium" ? "FREEMIUM" : "PAID"}
                </span>
              </div>

              <div
                style={{
                  padding: "1.2rem 1.35rem",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.9rem",
                }}
              >
                <p
                  style={{
                    color: "#cbd5e1",
                    fontSize: "0.88rem",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {tool.description}
                </p>
                <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                  {tool.roles.slice(0, 3).map((r) => (
                    <span
                      key={r}
                      style={{
                        padding: "0.18rem 0.55rem",
                        borderRadius: "6px",
                        background: "rgba(249,115,22,0.1)",
                        color: "#fb923c",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                      }}
                    >
                      {r}
                    </span>
                  ))}
                </div>
                <a
                  href={tool.url}
                  target="_blank"
                  rel={
                    tool.isAffiliate
                      ? "sponsored nofollow noopener noreferrer"
                      : "noopener noreferrer"
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: tool.accent,
                    color: "#05070f",
                    padding: "0.68rem 1rem",
                    borderRadius: "10px",
                    textDecoration: "none",
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "0.86rem",
                    marginTop: "auto",
                  }}
                >
                  {tool.pricingType === "freemium"
                    ? `Try ${tool.name} Free →`
                    : `Visit ${tool.name} →`}
                </a>
              </div>
            </div>
          ))
        )}
      </section>

      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          padding: "0 1.25rem 1.75rem",
          textAlign: "center",
          fontSize: "0.78rem",
          color: "#94a3b8",
        }}
      >
        Disclosure: Kuch tool links partner/affiliate links ho sakte hain (aapko extra charge nahi lagta). Details:{" "}
        <Link href="/disclaimer" style={{ color: "#fb923c", textDecoration: "underline" }}>
          Affiliate Disclosure
        </Link>
        .
      </div>

      <div
        style={{
          background: "rgba(249,115,22,0.06)",
          borderTop: "1px solid rgba(249,115,22,0.14)",
          borderBottom: "1px solid rgba(249,115,22,0.14)",
          padding: "2rem 1.25rem",
        }}
      >
        <div
          style={{
            maxWidth: "1140px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "center",
            gap: "3rem",
            flexWrap: "wrap",
          }}
        >
          {[
            { num: `${tools.length}`, label: "Curated Tools" },
            { num: `${roleOptions.length - 1}`, label: "Job Roles" },
            {
              num: `${tools.filter((t) => t.pricingType === "freemium").length}`,
              label: "Free / Freemium",
            },
            { num: "2026", label: "Updated" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "1.8rem",
                  color: "#f97316",
                }}
              >
                {stat.num}
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
