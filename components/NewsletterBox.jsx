"use client";

import { useState } from "react";

const FORM_URL = "https://formspree.io/f/mppwrgjn";

export default function NewsletterBox({ compact = false }) {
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
      aria-label="Weekly AI Newsletter Signup"
      style={{
        maxWidth: compact ? "780px" : "920px",
        margin: compact ? "2.5rem auto 0" : "2.5rem auto 1rem",
        padding: compact ? "1.6rem" : "2.25rem 1.75rem",
        borderRadius: "18px",
        background:
          "linear-gradient(135deg, rgba(249,115,22,0.12) 0%, rgba(15,23,42,0.92) 70%)",
        border: "1px solid rgba(249,115,22,0.34)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "inline-block",
          color: "#fb923c",
          fontSize: "0.72rem",
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          marginBottom: "0.6rem",
        }}
      >
        Free Weekly Hinglish AI Note
      </div>

      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: compact ? "1.35rem" : "clamp(1.4rem, 3vw, 1.9rem)",
          fontWeight: 800,
          color: "#fff",
          margin: "0 0 0.6rem",
          lineHeight: 1.28,
        }}
      >
        Har Sunday 1 Practical AI Workflow — Seedha Inbox Me
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          fontSize: "0.94rem",
          lineHeight: 1.65,
          maxWidth: "560px",
          margin: "0 auto 1.35rem",
        }}
      >
        Indian professionals, freelancers, aur students ke liye short, kaam ke AI tips aur
        templates. Zero spam, kabhi bhi unsubscribe karein.
      </p>

      {status === "sent" ? (
        <div
          style={{
            display: "inline-block",
            padding: "0.75rem 1.35rem",
            borderRadius: "10px",
            background: "rgba(16,185,129,0.16)",
            border: "1px solid rgba(16,185,129,0.45)",
            color: "#34d399",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "0.9rem",
          }}
        >
          Subscribed! Agle Sunday aapko pehla Hinglish AI workflow milega.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.65rem",
            justifyContent: "center",
            maxWidth: "500px",
            margin: "0 auto",
          }}
        >
          <input type="hidden" name="subject" value="newsletter-signup" />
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
              padding: "0.8rem 1rem",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.18)",
              background: "rgba(5,7,15,0.85)",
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
              padding: "0.8rem 1.5rem",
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
            {status === "sending" ? "Joining..." : "Free Join Karo →"}
          </button>
        </form>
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
