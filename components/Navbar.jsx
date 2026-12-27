"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import LogoMark from "./LogoMark";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Start Here", href: "/start-here" },
  { label: "Blogs", href: "/blog" },
  { label: "AI Tools", href: "/ai-tools" },
  { label: "1000 Prompts", href: "/prompts" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname() || "/";

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="site-navbar">
      <div className="site-navbar-inner">
        <Link
          href="/"
          className="site-logo"
          onClick={() => setMenuOpen(false)}
          aria-label={`${siteConfig.name} Home`}
        >
          <LogoMark size={36} />
          <span className="site-logo-text">{siteConfig.name}</span>
        </Link>

        <nav className="site-nav-desktop" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`site-nav-link${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="site-hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`ham-line${menuOpen ? " open-1" : ""}`} />
          <span className={`ham-line${menuOpen ? " open-2" : ""}`} />
          <span className={`ham-line${menuOpen ? " open-3" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="site-nav-mobile" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`site-nav-mobile-link${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
