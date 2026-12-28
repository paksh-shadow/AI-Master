import Link from "next/link";
import { siteConfig, CATEGORIES } from "@/lib/site";
import LogoMark from "./LogoMark";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/start-here", label: "Start Here (By Role)" },
  { href: "/blog", label: "All Articles" },
  { href: "/ai-tools", label: "AI Tools" },
  { href: "/prompts", label: "1,000 AI Prompts eBook" },
  { href: "/links", label: "Latest Links" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/sitemap.xml", label: "Sitemap" },
  { href: "/feed.xml", label: "RSS Feed" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div>
            <Link href="/" className="site-logo" style={{ marginBottom: "0.9rem" }}>
              <LogoMark size={34} />
              <span className="site-logo-text">{siteConfig.name}</span>
            </Link>
            <p className="site-footer-desc">
              Practical AI tutorials, tool reviews, and guides in Hinglish &amp; English for
              Indian and global professionals, freelancers, students, and builders.
            </p>
            <div className="site-footer-socials">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-social-pill"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="site-footer-heading">Explore</h4>
            <ul className="site-footer-list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="site-footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="site-footer-heading">Topics</h4>
            <ul className="site-footer-list">
              {CATEGORIES.map((topic) => (
                <li key={topic}>
                  <Link
                    href={`/blog?category=${encodeURIComponent(topic)}`}
                    className="site-footer-link"
                  >
                    {topic}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <div className="site-footer-legal">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="site-footer-link">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="site-footer-copy">
            <span>© {year} {siteConfig.name}. All rights reserved.</span>
            <a href={`mailto:${siteConfig.email}`} className="site-footer-email">
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
