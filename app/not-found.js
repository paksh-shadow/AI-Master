import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />
      <main
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "6rem 1.5rem",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>404</div>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "2rem",
            fontWeight: 800,
            margin: "0 0 0.85rem",
          }}
        >
          Page Not Found
        </h1>
        <p style={{ color: "#94a3b8", lineHeight: 1.7, margin: "0 0 2rem" }}>
          Yeh page ya article move ho gaya hai ya exist nahi karta.
        </p>
        <Link
          href="/blog"
          style={{
            display: "inline-block",
            background: "#f97316",
            color: "#fff",
            padding: "0.8rem 1.7rem",
            borderRadius: "10px",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Browse All Articles →
        </Link>
      </main>
      <Footer />
    </div>
  );
}
