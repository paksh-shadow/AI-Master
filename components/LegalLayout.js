import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LegalLayout({ title, updated, children }) {
  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#fff" }}>
      <Navbar />
      <main className="legal-main">
        <h1>{title}</h1>
        <p className="legal-updated">Last updated: {updated}</p>
        {children}
      </main>
      <Footer />
    </div>
  );
}
