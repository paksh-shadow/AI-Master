"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";

const FORM_URL = "https://formspree.io/f/mppwrgjn";

const labelStyle = {
  display: "block",
  fontFamily: "var(--font-display)",
  fontSize: "0.8rem",
  fontWeight: 700,
  color: "#cbd5e1",
  marginBottom: "0.45rem",
  letterSpacing: "0.05em",
  textTransform: "uppercase",
};

const inputStyle = {
  width: "100%",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.14)",
  borderRadius: "10px",
  padding: "0.82rem 1rem",
  color: "#fff",
  fontFamily: "var(--font-body)",
  fontSize: "0.95rem",
  outline: "none",
};

export default function ContactClient() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "1.75rem",
        alignItems: "start",
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "0 1.25rem 3rem",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "20px",
          padding: "2rem",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.3rem",
            fontWeight: 800,
            margin: "0 0 0.4rem",
          }}
        >
          Send a Message
        </h2>
        <p style={{ color: "#94a3b8", fontSize: "0.88rem", margin: "0 0 1.6rem" }}>
          Fill in the form and we&apos;ll respond within 24 hours.
        </p>

        {status === "sent" ? (
          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.2rem",
                color: "#fb923c",
                marginBottom: "0.5rem",
              }}
            >
              Message sent!
            </div>
            <p style={{ color: "#cbd5e1", lineHeight: 1.7, marginBottom: "1.25rem" }}>
              Thanks for reaching out. We&apos;ll reply to your email soon.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              style={{
                width: "100%",
                background: "#f97316",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "0.88rem 1.4rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}
          >
            <div>
              <label style={labelStyle} htmlFor="cf-name">
                Your Name
              </label>
              <input
                id="cf-name"
                type="text"
                name="name"
                placeholder="Your full name"
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle} htmlFor="cf-email">
                Email Address
              </label>
              <input
                id="cf-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle} htmlFor="cf-subject">
                Subject
              </label>
              <select
                id="cf-subject"
                name="subject"
                style={{ ...inputStyle, cursor: "pointer" }}
              >
                <option value="" style={{ background: "#05070f" }}>
                  Select a topic...
                </option>
                <option value="general" style={{ background: "#05070f" }}>
                  General Question
                </option>
                <option value="collab" style={{ background: "#05070f" }}>
                  Collaboration / Guest Post
                </option>
                <option value="feedback" style={{ background: "#05070f" }}>
                  Feedback
                </option>
                <option value="advertise" style={{ background: "#05070f" }}>
                  Advertise with Us
                </option>
                <option value="bug" style={{ background: "#05070f" }}>
                  Report an Issue
                </option>
              </select>
            </div>

            <div>
              <label style={labelStyle} htmlFor="cf-message">
                Message
              </label>
              <textarea
                id="cf-message"
                name="message"
                placeholder="Write your message here..."
                required
                rows={5}
                style={{ ...inputStyle, resize: "vertical", minHeight: "130px" }}
              />
            </div>

            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              style={{ position: "absolute", left: "-9999px" }}
              aria-hidden="true"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                width: "100%",
                background: "#f97316",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "0.9rem 1.5rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "0.98rem",
                cursor: status === "sending" ? "wait" : "pointer",
                opacity: status === "sending" ? 0.65 : 1,
              }}
            >
              {status === "sending" ? "Sending..." : "Send Message ⚡"}
            </button>

            {status === "error" && (
              <p
                role="alert"
                style={{ color: "#f87171", fontSize: "0.86rem", textAlign: "center", margin: 0 }}
              >
                Message not sent. Please try again or email{" "}
                <a href={`mailto:${siteConfig.email}`} style={{ color: "#fb923c" }}>
                  {siteConfig.email}
                </a>
                .
              </p>
            )}

            <p style={{ color: "#94a3b8", fontSize: "0.78rem", textAlign: "center", margin: 0 }}>
              We never share your email. No spam, ever.
            </p>
          </form>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
        {[
          {
            icon: "📧",
            title: "Email Us",
            sub: "We reply within 24 hours",
            accent: "#fb923c",
            bg: "rgba(249,115,22,0.12)",
          },
          {
            icon: "✍️",
            title: "Write for Us",
            sub: "Submit a guest post or article idea",
            accent: "#22d3ee",
            bg: "rgba(34,211,238,0.12)",
          },
          {
            icon: "🤝",
            title: "Collaborations",
            sub: "Brand deals, sponsorships & partnerships",
            accent: "#c4b5fd",
            bg: "rgba(167,139,250,0.12)",
          },
        ].map(({ icon, title, sub, accent, bg }) => (
          <div
            key={title}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "14px",
              padding: "1.35rem",
              display: "flex",
              alignItems: "flex-start",
              gap: "1rem",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "10px",
                background: bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.3rem",
                flexShrink: 0,
              }}
            >
              {icon}
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  color: "#fff",
                  marginBottom: "3px",
                }}
              >
                {title}
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                style={{
                  color: accent,
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {siteConfig.email}
              </a>
              <div style={{ color: "#94a3b8", fontSize: "0.8rem", marginTop: "2px" }}>{sub}</div>
            </div>
          </div>
        ))}

        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "14px",
            padding: "1.35rem",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.85rem",
              fontWeight: 700,
              color: "#fff",
              margin: "0 0 0.9rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Follow Us
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {siteConfig.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "10px",
                  padding: "0.75rem 1rem",
                  textDecoration: "none",
                  color: "#f1f5f9",
                  fontSize: "0.88rem",
                }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
                  {s.label}
                </span>
                <span style={{ color: "#94a3b8", fontSize: "0.8rem" }}>{s.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
