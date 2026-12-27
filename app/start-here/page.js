import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterBox from "@/components/NewsletterBox";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: `Start Here — Apne Role Ke Hisaab Se AI Roadmap | ${siteConfig.name}`,
  description:
    "Students, freelancers, aur small business owners ke liye curated step-by-step Hinglish AI reading roadmaps. Free tools se real workflows tak.",
  alternates: { canonical: "/start-here" },
};

const TRACKS = [
  {
    id: "students",
    title: "Students & Freshers",
    subtitle: "₹0 Free Tools Se Resume, Interviews & Career Ready Bano",
    accent: "#34d399",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.32)",
    steps: [
      {
        slug: "chatgpt-vs-claude-vs-gemini-india-pricing-2027",
        title: "ChatGPT vs Claude vs Gemini (India Pricing 2027)",
        why: "Pehle samjho Free ₹0 mein kaunsa tool best hai — galat plan par paise mat waste karo.",
      },
      {
        slug: "eight-post",
        title: "Prompt Engineering Kya Hai? Achi Prompt Kaise Likhe",
        why: "Weak prompt = generic answer. Is guide se 10x clearer outputs milenge.",
      },
      {
        slug: "fourth-post",
        title: "ChatGPT Se Professional Resume Kaise Banaye",
        why: "ATS-friendly resume bullets aur clean structure bina paid software ke.",
      },
      {
        slug: "ai-job-interview-preparation-freshers-india",
        title: "AI Se Job Interview Preparation (Freshers Guide)",
        why: "HR + technical mock interviews, crisp answers, aur confidence building.",
      },
      {
        slug: "ai-se-job-2027-freshers-guide",
        title: "AI Se Job Kaise Payen 2027: Freshers Guide",
        why: "2027 ke hiring trends aur practical portfolio roadmap.",
      },
      {
        slug: "sixth-post",
        title: "ChatGPT Se Apna Daily Schedule Kaise Banaye",
        why: "College/study aur daily skill practice ko 10 minute mein plan karo.",
      },
    ],
  },
  {
    id: "freelancers",
    title: "Freelancers & Creators",
    subtitle: "Proposals, Invoicing, AI Agents & Micro-SaaS Se Income Badhao",
    accent: "#fb923c",
    bg: "rgba(249,115,22,0.09)",
    border: "rgba(249,115,22,0.34)",
    steps: [
      {
        slug: "AI-Se-day-ka-work",
        title: "AI Se Din Ka Kaam 3 Ghante Mein Khatam Karein",
        why: "Core daily productivity workflow jo client delivery speed double karta hai.",
      },
      {
        slug: "ai-powered-invoicing-templates-indian-freelancers",
        title: "AI Invoicing Templates for Indian Freelancers",
        why: "GST/UPI-friendly client invoicing & payment follow-up templates.",
      },
      {
        slug: "best-ai-agents-indian-freelancers-2027",
        title: "Best AI Agents for Indian Freelancers (2027)",
        why: "Research, email drafting, aur repetitive client work automate karo.",
      },
      {
        slug: "vibe-coding-guide",
        title: "Vibe Coding 2026: AI Se Apps Aur Websites Banao",
        why: "Landing pages aur tools bina heavy coding team ke jaldi ship karo.",
      },
      {
        slug: "micro-saas-with-ai-guide",
        title: "AI Micro-SaaS Kaise Banaye (No-Code + Code)",
        why: "Freelancing ke saath apna chhota recurring product launch karne ka blueprint.",
      },
      {
        slug: "chatgpt-vs-claude-vs-gemini-india-pricing-2027",
        title: "Kaunsa Paid Plan Lein? (₹399 vs ₹1,950 vs ₹2,399)",
        why: "Real GST-inclusive INR breakdown taaki ROI clear rahe.",
      },
    ],
  },
  {
    id: "business",
    title: "Small Business & Non-Tech Professionals",
    subtitle: "WhatsApp Support, Budgets & Meetings Ko Smartly Automate Karo",
    accent: "#60a5fa",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.32)",
    steps: [
      {
        slug: "ai-powered-whatsapp-automated-replies-indian-small-businesses",
        title: "AI WhatsApp Automated Replies for Indian Small Businesses",
        why: "FAQ, pricing, aur booking messages 24/7 polite Hinglish mein handle karo.",
      },
      {
        slug: "ai-budget-planning-2027",
        title: "AI Budget Planning 2027 for Small Businesses",
        why: "Kis tool par spend karna chahiye aur kahan free tier kaafi hai.",
      },
      {
        slug: "ai-non-tech-professionals",
        title: "AI for Non-Tech Professionals (Doctors, Lawyers, Teachers)",
        why: "Bina coding ke har hafte 10+ hours bachane ke practical tarike.",
      },
      {
        slug: "Meeting-AI",
        title: "Meetings Ka 70% Time Waste Kaise Fix Karein",
        why: "Auto notes, summaries, aur instant action items setup.",
      },
      {
        slug: "india-ai-agents-reality-2027",
        title: "India AI Agents Reality 2027 (86% vs 23% Gap)",
        why: "TCS, Cognizant, IndiaMART kya kar rahe hain — aur SMEs kaise aage niklein.",
      },
      {
        slug: "future-trends-small-business-ai",
        title: "Future Trends for Small Business AI (2027+)",
        why: "Agle 12 mahine ke liye low-risk AI adoption roadmap.",
      },
    ],
  },
];

export default function StartHerePage() {
  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />

      <main>
        <section
          style={{
            padding: "4rem 1.25rem 2.5rem",
            textAlign: "center",
            background:
              "radial-gradient(ellipse 75% 50% at 50% -10%, rgba(249,115,22,0.16) 0%, transparent 70%)",
          }}
        >
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <div
              style={{
                display: "inline-block",
                padding: "0.3rem 0.9rem",
                borderRadius: "999px",
                background: "rgba(249,115,22,0.12)",
                border: "1px solid rgba(249,115,22,0.34)",
                color: "#fb923c",
                fontSize: "0.72rem",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.09em",
                marginBottom: "1rem",
              }}
            >
              Curated Reading Paths
            </div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                margin: "0 0 1rem",
              }}
            >
              Start Here: Apna <span style={{ color: "#fb923c" }}>AI Roadmap</span> Chuno
            </h1>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1.02rem",
                lineHeight: 1.7,
                maxWidth: "600px",
                margin: "0 auto 1.6rem",
              }}
            >
              46+ articles dekh kar confuse hone ki zaroorat nahi. Neeche apna role choose
              karo aur Step 1 se 6 tak seedha practical Hinglish guides follow karo.
            </p>
            <div style={{ display: "flex", gap: "0.65rem", justifyContent: "center", flexWrap: "wrap" }}>
              {TRACKS.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  style={{
                    padding: "0.58rem 1.1rem",
                    borderRadius: "10px",
                    background: t.bg,
                    border: `1px solid ${t.border}`,
                    color: t.accent,
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "0.84rem",
                    textDecoration: "none",
                  }}
                >
                  {t.title} ↓
                </a>
              ))}
            </div>
          </div>
        </section>

        <section style={{ maxWidth: "1040px", margin: "0 auto", padding: "0 1.25rem 2rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
          {TRACKS.map((track) => (
            <div
              key={track.id}
              id={track.id}
              style={{
                background: track.bg,
                border: `1px solid ${track.border}`,
                borderRadius: "20px",
                padding: "1.75rem",
                scrollMarginTop: "88px",
              }}
            >
              <div style={{ marginBottom: "1.25rem" }}>
                <div
                  style={{
                    color: track.accent,
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "0.72rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.09em",
                    marginBottom: "0.35rem",
                  }}
                >
                  6-Step Learning Path
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.4rem, 3vw, 1.85rem)",
                    fontWeight: 800,
                    color: "#fff",
                    margin: "0 0 0.3rem",
                  }}
                >
                  {track.title}
                </h2>
                <p style={{ color: "#cbd5e1", fontSize: "0.94rem", margin: 0 }}>{track.subtitle}</p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
                  gap: "0.9rem",
                }}
              >
                {track.steps.map((step, i) => (
                  <Link
                    key={`${track.id}-${step.slug}`}
                    href={`/blog/${step.slug}`}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.45rem",
                      background: "rgba(5,7,15,0.65)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "14px",
                      padding: "1.1rem",
                      textDecoration: "none",
                      color: "#fff",
                    }}
                  >
                    <span
                      style={{
                        color: track.accent,
                        fontFamily: "var(--font-display)",
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      Step {i + 1}
                    </span>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: "0.98rem",
                        lineHeight: 1.35,
                        color: "#f8fafc",
                      }}
                    >
                      {step.title}
                    </div>
                    <p style={{ color: "#94a3b8", fontSize: "0.82rem", lineHeight: 1.5, margin: 0 }}>
                      {step.why}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section style={{ maxWidth: "920px", margin: "1rem auto 0", padding: "0 1.25rem" }}>
          <div
            style={{
              background: "linear-gradient(135deg, rgba(249,115,22,0.14), rgba(15,23,42,0.94))",
              border: "1px solid rgba(249,115,22,0.42)",
              borderRadius: "18px",
              padding: "1.75rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div style={{ flex: "1 1 300px" }}>
              <div style={{ color: "#fb923c", fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: "0.35rem" }}>
                Fastest Shortcut
              </div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 800, margin: "0 0 0.4rem" }}>
                {siteConfig.ebook.title} — ₹{siteConfig.ebook.priceInr}
              </h2>
              <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.55, margin: 0 }}>
                1,000 copy-paste prompts across 10 chapters — har role ke liye ready templates, instant Topmate UPI download.
              </p>
            </div>
            <Link
              href="/prompts"
              style={{
                padding: "0.82rem 1.45rem",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #f97316, #ea580c)",
                color: "#fff",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "0.9rem",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              See 1,000 Prompts →
            </Link>
          </div>
        </section>

        <div style={{ padding: "0 1.25rem 2rem" }}>
          <NewsletterBox />
        </div>
      </main>

      <Footer />
    </div>
  );
}
