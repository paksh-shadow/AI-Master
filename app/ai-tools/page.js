import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIToolsClient from "./AIToolsClient";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Best AI Tools (2026) — Free & Paid Directory",
  description:
    "Handpicked AI tools for writing, coding, image generation, video, voice, search, and productivity.",
  alternates: { canonical: "/ai-tools" },
};

export default function AIToolsPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />
      <main>
        <section
          style={{
            padding: "4.5rem 1.25rem 2.75rem",
            textAlign: "center",
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(249,115,22,0.16) 0%, transparent 72%)",
          }}
        >
          <div style={{ maxWidth: "720px", margin: "0 auto" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(249,115,22,0.12)",
                border: "1px solid rgba(249,115,22,0.35)",
                color: "#fb923c",
                borderRadius: "20px",
                padding: "0.35rem 1rem",
                fontSize: "0.73rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "1.35rem",
              }}
            >
              Curated by {siteConfig.name}
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.1rem, 5.5vw, 4rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.04em",
                margin: "0 0 1rem",
              }}
            >
              Best AI Tools{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #f97316, #ef4444)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Worth Trying in 2026
              </span>
            </h1>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1rem",
                lineHeight: 1.75,
                maxWidth: "520px",
                margin: "0 auto",
              }}
            >
              Handpicked AI tools across writing, coding, image generation, video, voice,
              and productivity — most are free to start.
            </p>
          </div>
        </section>

        <AIToolsClient />
      </main>
      <Footer />
    </div>
  );
}
