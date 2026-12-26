import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactClient from "./ContactClient";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} for questions, feedback, guest posts, or collaborations.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />
      <main>
        <section
          style={{
            padding: "4.5rem 1.25rem 2.75rem",
            textAlign: "center",
            background:
              "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(249,115,22,0.14) 0%, transparent 72%)",
          }}
        >
          <div style={{ maxWidth: "620px", margin: "0 auto" }}>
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
                marginBottom: "1.2rem",
              }}
            >
              Get In Touch
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.04em",
                margin: "0 0 1rem",
              }}
            >
              We&apos;d Love to{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #f97316, #ef4444)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Hear From You
              </span>
            </h1>
            <p style={{ color: "#cbd5e1", fontSize: "1rem", lineHeight: 1.8, margin: 0 }}>
              Have a question, suggestion, or want to collaborate? Drop us a message and
              we&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </section>

        <ContactClient />
      </main>
      <Footer />
    </div>
  );
}
