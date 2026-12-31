import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";

const { ebook } = siteConfig;

export const metadata = {
  title: `${ebook.title} — ₹${ebook.priceInr}`,
  description:
    "1,000 ready-to-use, copy-paste AI prompts across 10 real-world chapters (Career, SEO, Reels, Freelancing, WhatsApp Business, Coding, Students, Productivity, Design & AI Agents). 93-page PDF for Indian professionals & creators.",
  alternates: { canonical: "/prompts" },
  openGraph: {
    title: `${ebook.title} — ₹${ebook.priceInr}`,
    description:
      "1,000 copy-paste AI prompts across 10 color-coded chapters in a 93-page designed PDF. Instant download via Topmate.",
    url: `${siteConfig.url}/prompts`,
    images: [{ url: ebook.coverImage, width: 1280, height: 720, alt: ebook.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ebook.title} — ₹${ebook.priceInr}`,
    description:
      "1,000 copy-paste AI prompts across 10 chapters. Instant PDF download for just ₹199.",
    images: [ebook.coverImage],
  },
};

const CHAPTERS = [
  { num: "01", title: "Career, Resume & Job Prep", count: 100, color: "#34d399", desc: "ATS resumes, LinkedIn rewrites, HR interview prep & salary negotiation." },
  { num: "02", title: "Content Writing, Blogging & SEO", count: 100, color: "#22d3ee", desc: "Outlines, Hinglish drafts, meta descriptions, FAQs & internal linking." },
  { num: "03", title: "Social Media, Reels & YouTube", count: 100, color: "#f472b6", desc: "50-sec Shorts scripts, hooks, carousel copy & viral caption angles." },
  { num: "04", title: "Freelancing, Pitches & Invoicing", count: 100, color: "#a78bfa", desc: "Upwork proposals, client onboarding, polite follow-ups & payment reminders." },
  { num: "05", title: "Small Business, WhatsApp & Sales", count: 100, color: "#fbbf24", desc: "WhatsApp auto-replies, festive offers, customer support & lead closing." },
  { num: "06", title: "Coding, Web Dev & Vibe Coding", count: 100, color: "#60a5fa", desc: "Code review, debugging, Next.js/React prompts, API specs & test cases." },
  { num: "07", title: "Students, Exam Prep & Learning", count: 100, color: "#2dd4bf", desc: "Simple Hinglish explanations, revision sheets, MCQs & project ideas." },
  { num: "08", title: "Productivity, Planning & Daily Work", count: 100, color: "#fb923c", desc: "Daily scheduling, meeting notes, email triage & Eisenhower prioritization." },
  { num: "09", title: "AI Image, Design & Branding", count: 100, color: "#fb7185", desc: "Thumbnails, blog covers, product photography & minimalist brand prompts." },
  { num: "10", title: "AI Agents & Automation Workflows", count: 100, color: "#818cf8", desc: "n8n, Make, Node.js workflows, human-in-the-loop approvals & agent specs." },
];

const SAMPLE_PROMPTS = [
  {
    tag: "01 · Career & Resume",
    text: "Act as a senior Indian tech recruiter. Rewrite my resume summary for a [JOB ROLE] position with [YEARS] years of experience using measurable impact bullets and ATS-friendly keywords.",
  },
  {
    tag: "03 · YouTube & Reels",
    text: "Write a 50-second YouTube Short script in natural Hinglish on '[TOPIC]' with a 3-second pattern-interrupt hook, crisp pacing, and save/subscribe CTA.",
  },
  {
    tag: "05 · WhatsApp Business",
    text: "Write 5 polite, fast WhatsApp Business auto-reply templates (greeting, away, pricing inquiry, order confirmation, feedback request) in crisp Hinglish for a [BUSINESS TYPE].",
  },
  {
    tag: "10 · AI Automation",
    text: "Design a step-by-step AI automation workflow (trigger → AI step → human approval → publish) for '[PROCESS]' using Make, n8n, or Node.js.",
  },
];

const FAQS = [
  {
    q: "Payment ke baad eBook kaise milegi?",
    a: "Topmate par UPI / Card / NetBanking se payment complete hote hi 93-page PDF ka instant download link screen aur email par mil jayega.",
  },
  {
    q: "Ye prompts kis AI tool me kaam karte hain?",
    a: "Saare 1,000 prompts ChatGPT, Claude, Gemini, Perplexity, aur kisi bhi modern LLM me direct copy-paste karke kaam karte hain.",
  },
  {
    q: "Kya ye beginners ke liye bhi useful hai?",
    a: "Bilkul! Har prompt me highlighted [PLACEHOLDER] tags hain — bas apne topic/role/budget se replace karo aur ready output paao.",
  },
  {
    q: "Kya refund ya corrupt file ka replacement milta hai?",
    a: "Kyunki ye instant digital PDF download hai, general purchases final hoti hain — lekin agar aapko galat file mile, download link fail ho, ya PDF corrupt ho, to shadowpaksh@gmail.com par email karo; hum verified order ke liye fresh working copy turant bhejenge.",
  },
];

function renderPromptText(text) {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <span
        key={i}
        style={{
          display: "inline-block",
          background: "rgba(249,115,22,0.18)",
          color: "#fdba74",
          border: "1px solid rgba(249,115,22,0.45)",
          borderRadius: "6px",
          padding: "0.05rem 0.42rem",
          fontWeight: 700,
          fontSize: "0.9em",
        }}
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function PromptsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: ebook.title,
    description:
      "1,000 unique copy-paste AI prompts across 10 color-coded chapters in a 93-page designed PDF for Indian professionals, freelancers, students, and builders.",
    image: `${siteConfig.url}${ebook.coverImage}`,
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: {
      "@type": "Offer",
      url: ebook.buyUrl,
      priceCurrency: "INR",
      price: String(ebook.priceInr),
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main style={{ maxWidth: "1080px", margin: "0 auto", padding: "3.5rem 1.25rem 3rem" }}>
        {/* HERO */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem",
            alignItems: "center",
            marginBottom: "4rem",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.35rem 0.85rem",
                borderRadius: "999px",
                background: "rgba(249,115,22,0.14)",
                border: "1px solid rgba(249,115,22,0.45)",
                color: "#fb923c",
                fontFamily: "var(--font-display)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}
            >
              2027 Edition · 93 Pages · Instant PDF
            </div>

            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.1rem, 4.8vw, 3.35rem)",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                margin: "0 0 1.1rem",
              }}
            >
              The <span style={{ color: "#fb923c" }}>1,000 AI Prompts</span> Playbook
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                fontSize: "1.05rem",
                lineHeight: 1.7,
                margin: "0 0 1.6rem",
              }}
            >
              Blank prompt box dekh kar time waste karna band karo. 10 real-world chapters
              me <strong>1,000 unique, copy-paste AI prompts</strong> — ChatGPT, Claude aur
              Gemini sab ke liye ready. Indian professionals, freelancers, students aur
              creators ke liye specially curated.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.9rem",
                alignItems: "center",
                marginBottom: "1.1rem",
              }}
            >
              <a
                href={ebook.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "linear-gradient(135deg, #f97316, #ea580c)",
                  color: "#fff",
                  padding: "0.95rem 1.9rem",
                  borderRadius: "12px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "1rem",
                  textDecoration: "none",
                  boxShadow: "0 10px 30px rgba(249,115,22,0.32)",
                }}
              >
                Get Instant Access — ₹{ebook.priceInr} →
              </a>
              <a
                href="#samples"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "0.95rem 1.4rem",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.16)",
                  color: "#e2e8f0",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  textDecoration: "none",
                }}
              >
                See Free Samples
              </a>
            </div>

            <div style={{ color: "#94a3b8", fontSize: "0.84rem" }}>
              ✓ Secure UPI / Card Checkout on Topmate · ✓ Zero Subscription · ✓ Instant Download
            </div>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(249,115,22,0.32)",
              borderRadius: "20px",
              padding: "0.85rem",
              boxShadow: "0 20px 60px rgba(0,0,0,0.55)",
            }}
          >
            <Image
              src={ebook.coverImage}
              alt={ebook.title}
              width={1280}
              height={720}
              priority
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "14px",
                display: "block",
              }}
              sizes="(max-width: 768px) 100vw, 500px"
            />
          </div>
        </section>

        {/* STATS STRIP */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1rem",
            marginBottom: "4rem",
          }}
        >
          {[
            { value: "1,000", label: "Unique Copy-Paste Prompts" },
            { value: "10", label: "Color-Coded Chapters" },
            { value: "93 Pages", label: "Clean Printable A4 PDF" },
            { value: `₹${ebook.priceInr}`, label: "One-Time Price (No Subscription)" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: "1.25rem",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.7rem",
                  fontWeight: 800,
                  color: "#fb923c",
                  marginBottom: "0.2rem",
                }}
              >
                {stat.value}
              </div>
              <div style={{ color: "#cbd5e1", fontSize: "0.86rem" }}>{stat.label}</div>
            </div>
          ))}
        </section>

        {/* REAL PDF PAGE PREVIEWS */}
        <section style={{ marginBottom: "4.5rem" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3.2vw, 2.25rem)",
              fontWeight: 800,
              margin: "0 0 0.6rem",
              letterSpacing: "-0.02em",
            }}
          >
            Look Inside the 93-Page PDF
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "0.96rem", margin: "0 0 1.8rem" }}>
            Buy karne se pehle actual PDF ke 3 sample pages dekho — clean printable A4 design, color-coded chapters aur highlighted placeholders.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.4rem",
            }}
          >
            {[
              {
                src: "/ebooks/preview-page-1.jpg",
                label: "Page 1 · Cover Edition",
                alt: "Cover page of The 1,000 AI Prompts Playbook 2027 Edition",
              },
              {
                src: "/ebooks/preview-page-2.jpg",
                label: "Page 2 · 5-Part Formula & Index",
                alt: "Quick-start 5-part AI prompt formula and 10-chapter table of contents inside the PDF",
              },
              {
                src: "/ebooks/preview-page-3.jpg",
                label: "Page 3 · Chapter 01 Sample",
                alt: "Chapter 01 Career, Resume and Job Prep copy-paste prompts with placeholder tags",
              },
            ].map((pg) => (
              <figure
                key={pg.src}
                style={{
                  margin: 0,
                  padding: "0.75rem",
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
                }}
              >
                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: "12px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "#0b1020",
                  }}
                >
                  <Image
                    src={pg.src}
                    alt={pg.alt}
                    width={900}
                    height={1273}
                    style={{ width: "100%", height: "auto", display: "block" }}
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
                <figcaption
                  style={{
                    marginTop: "0.7rem",
                    textAlign: "center",
                    fontFamily: "var(--font-display)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "#cbd5e1",
                  }}
                >
                  {pg.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CHAPTERS */}
        <section style={{ marginBottom: "4.5rem" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3.2vw, 2.25rem)",
              fontWeight: 800,
              margin: "0 0 0.6rem",
              letterSpacing: "-0.02em",
            }}
          >
            Andar Kya-Kya Milega? (10 Chapters)
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "0.98rem", margin: "0 0 1.8rem" }}>
            Har chapter me exactly 100 unique, field-ready prompts hain — total 1,000 prompts.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
              gap: "1rem",
            }}
          >
            {CHAPTERS.map((ch) => (
              <div
                key={ch.num}
                style={{
                  padding: "1.25rem 1.35rem",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  borderLeft: `4px solid ${ch.color}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.45rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: ch.color,
                      letterSpacing: "0.08em",
                    }}
                  >
                    CHAPTER {ch.num}
                  </span>
                  <span style={{ fontSize: "0.74rem", color: "#94a3b8" }}>
                    {ch.count} prompts
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.06rem",
                    fontWeight: 700,
                    margin: "0 0 0.4rem",
                    color: "#fff",
                  }}
                >
                  {ch.title}
                </h3>
                <p style={{ color: "#94a3b8", fontSize: "0.86rem", lineHeight: 1.55, margin: 0 }}>
                  {ch.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SAMPLE PROMPTS */}
        <section id="samples" style={{ marginBottom: "4.5rem" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3.2vw, 2.25rem)",
              fontWeight: 800,
              margin: "0 0 0.6rem",
            }}
          >
            4 Free Sample Prompts (Direct From the PDF)
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "0.96rem", margin: "0 0 1.6rem" }}>
            Orange highlighted <strong style={{ color: "#fdba74" }}>[TAGS]</strong> ko apni
            details se replace karo aur instantly best output paao.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1rem",
            }}
          >
            {SAMPLE_PROMPTS.map((sp) => (
              <div
                key={sp.tag}
                style={{
                  padding: "1.35rem",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.035)",
                  border: "1px solid rgba(249,115,22,0.28)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    color: "#fb923c",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "0.65rem",
                  }}
                >
                  {sp.tag}
                </div>
                <p
                  style={{
                    color: "#e2e8f0",
                    fontSize: "0.92rem",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {renderPromptText(sp.text)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section style={{ marginBottom: "4rem" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
              fontWeight: 800,
              margin: "0 0 1.4rem",
            }}
          >
            Common Questions
          </h2>
          <div style={{ display: "grid", gap: "0.85rem" }}>
            {FAQS.map((f) => (
              <div
                key={f.q}
                style={{
                  padding: "1.2rem 1.35rem",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#fff",
                    margin: "0 0 0.4rem",
                  }}
                >
                  {f.q}
                </h3>
                <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section
          style={{
            textAlign: "center",
            padding: "2.8rem 1.5rem",
            borderRadius: "22px",
            background: "linear-gradient(135deg, rgba(249,115,22,0.16), rgba(15,23,42,0.92))",
            border: "1px solid rgba(249,115,22,0.45)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3.6vw, 2.35rem)",
              fontWeight: 800,
              margin: "0 0 0.7rem",
            }}
          >
            AI Se 10× Faster Kaam Shuru Karo
          </h2>
          <p
            style={{
              color: "#cbd5e1",
              fontSize: "1rem",
              maxWidth: "560px",
              margin: "0 auto 1.6rem",
              lineHeight: 1.65,
            }}
          >
            Ek chai/coffee ke budget se bhi kam me 93 pages ka lifetime reference — 1,000
            prompts jo har roz time bachayenge.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.9rem", flexWrap: "wrap" }}>
            <a
              href={ebook.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "linear-gradient(135deg, #f97316, #ea580c)",
                color: "#fff",
                padding: "0.95rem 2.1rem",
                borderRadius: "12px",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1rem",
                textDecoration: "none",
              }}
            >
              Buy Now on Topmate — ₹{ebook.priceInr} →
            </a>
            <Link
              href="/ai-tools"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.95rem 1.5rem",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "#e2e8f0",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "0.92rem",
                textDecoration: "none",
              }}
            >
              Explore Free AI Tools
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
