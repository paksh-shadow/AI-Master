"use client";

import { useState } from "react";

const FORM_URL = "https://formspree.io/f/mppwrgjn";
const LEAD_MAGNET_PDF = "/ebooks/ai-tools-starter-kit-2027.pdf";

export default function NewsletterBox({ compact = false, id = "newsletter" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("sending");
    try {
      const formData = new FormData(e.currentTarget);
      const res = await fetch(FORM_URL, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("failed");
      setEmail("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id={id}
      aria-label="Free AI Tools Starter Kit & Weekly Newsletter"
      style={{
        maxWidth: compact ? "780px" : "920px",
        margin: compact ? "2.5rem auto 0" : "2.75rem auto 1rem",
        padding: compact ? "1.65rem" : "2.35rem 1.75rem",
        borderRadius: "18px",
        background:
          "linear-gradient(135deg, rgba(249,115,22,0.13) 0%, rgba(15,23,42,0.94) 72%)",
        border: "1px solid rgba(249,115,22,0.38)",
        textAlign: "center",
        scrollMarginTop: "88px",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          padding: "0.28rem 0.8rem",
          borderRadius: "999px",
          background: "rgba(16,185,129,0.14)",
          border: "1px solid rgba(16,185,129,0.38)",
          color: "#34d399",
          fontSize: "0.7rem",
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.09em",
          marginBottom: "0.7rem",
        }}
      >
        Free 1-Page PDF + Weekly Hinglish Note
      </div>

      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: compact ? "1.35rem" : "clamp(1.42rem, 3vw, 1.95rem)",
          fontWeight: 800,
          color: "#fff",
          margin: "0 0 0.6rem",
          lineHeight: 1.26,
        }}
      >
        Free &ldquo;AI Tools Starter Kit&rdquo; PDF Download Karo
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          fontSize: "0.94rem",
          lineHeight: 1.65,
          maxWidth: "590px",
          margin: "0 auto 1.35rem",
        }}
      >
        Role-wise AI stack (Students, Freelancers, Small Business), Dec 2026 India pricing
        cheat sheet, aur 5 copy-paste Hinglish prompts — join karte hi instant PDF link +
        har Sunday 1 practical workflow inbox mein.
      </p>

      {status === "sent" ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.9rem",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "0.7rem 1.25rem",
              borderRadius: "10px",
              background: "rgba(16,185,129,0.16)",
              border: "1px solid rgba(16,185,129,0.45)",
              color: "#34d399",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.9rem",
            }}
          >
            Welcome! Aapka free Starter Kit PDF ready hai — neeche se download karein.
          </div>
          <a
            href={LEAD_MAGNET_PDF}
            download="AI-Tools-Starter-Kit-2027-AI-Master.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "0.82rem 1.6rem",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #10b981, #059669)",
              color: "#fff",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "0.92rem",
              textDecoration: "none",
              boxShadow: "0 0 22px rgba(16,185,129,0.28)",
            }}
          >
            Download Free Starter Kit PDF (1 Page) ↓
          </a>
        </div>
      ) : (
        <>
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.65rem",
              justifyContent: "center",
              maxWidth: "520px",
              margin: "0 auto",
            }}
          >
            <input type="hidden" name="subject" value="newsletter-starter-kit-signup" />
            <input type="hidden" name="source" value={compact ? "article" : "homepage"} />
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              style={{ position: "absolute", left: "-9999px" }}
              aria-hidden="true"
            />
            <input
              type="email"
              name="email"
              required
              aria-label="Your email address"
              placeholder="apna@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: "1 1 240px",
                padding: "0.82rem 1rem",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(5,7,15,0.88)",
                color: "#fff",
                fontFamily: "var(--font-body)",
                fontSize: "0.94rem",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                padding: "0.82rem 1.5rem",
                borderRadius: "10px",
                border: "none",
                background: "#f97316",
                color: "#fff",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "0.92rem",
                cursor: status === "sending" ? "wait" : "pointer",
                opacity: status === "sending" ? 0.7 : 1,
                whiteSpace: "nowrap",
              }}
            >
              {status === "sending" ? "Unlocking PDF..." : "Send Free PDF →"}
            </button>
          </form>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "0.78rem",
              margin: "0.75rem 0 0",
            }}
          >
            Instant 1-page PDF download · Zero spam · Kabhi bhi unsubscribe karein.
          </p>
        </>
      )}

      {status === "error" && (
        <p
          role="alert"
          style={{ color: "#f87171", fontSize: "0.82rem", margin: "0.75rem 0 0" }}
        >
          Subscribe nahi ho paaya — please thodi der baad try karein.
        </p>
      )}
    </section>
  );
}
