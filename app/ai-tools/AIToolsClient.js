"use client";

import { useState } from "react";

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

const tools = [
  {
    name: "ChatGPT",
    emoji: "💬",
    category: "Writing",
    pricingType: "freemium",
    description:
      "OpenAI's powerful conversational AI for writing, coding, analysis, and much more.",
    url: "https://chat.openai.com",
    tags: ["Writing", "Coding", "Analysis"],
    accent: "#10b981",
  },
  {
    name: "Claude",
    emoji: "🧠",
    category: "Writing",
    pricingType: "freemium",
    description:
      "Anthropic's AI assistant — best for long documents, nuanced reasoning, and coding.",
    url: "https://claude.ai",
    tags: ["Writing", "Analysis", "Coding"],
    accent: "#f97316",
  },
  {
    name: "Gemini",
    emoji: "✨",
    category: "Writing",
    pricingType: "freemium",
    description:
      "Google's multimodal AI — works with text, images, and integrates with Google Workspace.",
    url: "https://gemini.google.com",
    tags: ["Writing", "Search", "Multimodal"],
    accent: "#3b82f6",
  },
  {
    name: "Midjourney",
    emoji: "🎨",
    category: "Image",
    pricingType: "paid",
    description:
      "The gold standard for AI art generation. Produces stunning, photorealistic images from text.",
    url: "https://midjourney.com",
    tags: ["Art", "Design", "Creative"],
    accent: "#a78bfa",
  },
  {
    name: "DALL·E 3",
    emoji: "🖼️",
    category: "Image",
    pricingType: "freemium",
    description:
      "OpenAI's image generator built into ChatGPT. Great for precise instruction-following.",
    url: "https://openai.com/dall-e-3",
    tags: ["Image", "Design", "Creative"],
    accent: "#ec4899",
  },
  {
    name: "Adobe Firefly",
    emoji: "🔥",
    category: "Image",
    pricingType: "freemium",
    description:
      "Safe for commercial use — trained on licensed content and integrated with Photoshop.",
    url: "https://firefly.adobe.com",
    tags: ["Image", "Design", "Commercial"],
    accent: "#f59e0b",
  },
  {
    name: "Cursor",
    emoji: "⚡",
    category: "Coding",
    pricingType: "freemium",
    description:
      "AI-powered code editor built on VS Code. Write, debug, and refactor code with AI chat.",
    url: "https://cursor.sh",
    tags: ["Coding", "VSCode", "Productivity"],
    accent: "#22d3ee",
  },
  {
    name: "GitHub Copilot",
    emoji: "🐙",
    category: "Coding",
    pricingType: "freemium",
    description:
      "AI pair programmer that suggests code completions and edits directly in your editor.",
    url: "https://github.com/features/copilot",
    tags: ["Coding", "Autocomplete", "GitHub"],
    accent: "#6366f1",
  },
  {
    name: "Perplexity AI",
    emoji: "🔍",
    category: "Search",
    pricingType: "freemium",
    description:
      "AI-powered search engine that gives sourced, summarized answers in real-time.",
    url: "https://perplexity.ai",
    tags: ["Search", "Research", "Real-time"],
    accent: "#14b8a6",
  },
  {
    name: "ElevenLabs",
    emoji: "🎙️",
    category: "Voice",
    pricingType: "freemium",
    description:
      "Ultra-realistic AI voice cloning and text-to-speech used by creators worldwide.",
    url: "https://elevenlabs.io",
    tags: ["Voice", "TTS", "Podcast"],
    accent: "#f43f5e",
  },
  {
    name: "Runway ML",
    emoji: "🎬",
    category: "Video",
    pricingType: "freemium",
    description:
      "AI video generation and editing — create cinematic videos from text or images.",
    url: "https://runwayml.com",
    tags: ["Video", "Creative", "Editing"],
    accent: "#8b5cf6",
  },
  {
    name: "Notion AI",
    emoji: "📝",
    category: "Productivity",
    pricingType: "paid",
    description:
      "AI built into Notion for writing, summarizing, brainstorming, and organizing notes.",
    url: "https://notion.so/product/ai",
    tags: ["Notes", "Writing", "Productivity"],
    accent: "#94a3b8",
  },
  {
    name: "Ideogram",
    emoji: "🔤",
    category: "Image",
    pricingType: "freemium",
    description:
      "Best AI tool for generating accurate text within images — great for thumbnails and posters.",
    url: "https://ideogram.ai",
    tags: ["Image", "Text-in-image", "Design"],
    accent: "#fb923c",
  },
  {
    name: "Otter.ai",
    emoji: "🦦",
    category: "Productivity",
    pricingType: "freemium",
    description:
      "AI meeting transcription and summary tool. Auto-generates action items from calls.",
    url: "https://otter.ai",
    tags: ["Meetings", "Transcription", "Notes"],
    accent: "#34d399",
  },
  {
    name: "Luma AI",
    emoji: "🎥",
    category: "Video",
    pricingType: "freemium",
    description:
      "Cinematic AI video with realistic motion. Dream Machine makes video creation fast.",
    url: "https://lumalabs.ai",
    tags: ["Video", "3D", "Creative"],
    accent: "#e879f9",
  },
];

export default function AIToolsClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [pricingFilter, setPricingFilter] = useState("All");

  const filtered = tools.filter((t) => {
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q));
    const matchPricing =
      pricingFilter === "All" ||
      (pricingFilter === "Free" && t.pricingType === "freemium") ||
      (pricingFilter === "Paid" && t.pricingType === "paid");
    return matchCat && matchSearch && matchPricing;
  });

  return (
    <>
      <div
        style={{
          maxWidth: "1140px",
          margin: "0 auto",
          padding: "0 1.25rem 1.25rem",
          display: "flex",
          flexWrap: "wrap",
          gap: "0.85rem",
          alignItems: "center",
        }}
      >
        <input
          type="search"
          aria-label="Search AI tools"
          placeholder="Search tools (e.g. coding, image, voice)..."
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
            No tools found. Try a different search or filter.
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
                  gap: "1rem",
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
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  {tool.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "0.18rem 0.6rem",
                        borderRadius: "6px",
                        background: "rgba(255,255,255,0.05)",
                        color: "#94a3b8",
                        fontSize: "0.74rem",
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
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
            {
              num: `${tools.filter((t) => t.pricingType === "freemium").length}`,
              label: "Free / Freemium",
            },
            { num: `${toolCategories.length - 1}`, label: "Categories" },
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
