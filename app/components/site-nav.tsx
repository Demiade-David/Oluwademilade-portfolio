"use client";

import { useState } from "react";
import Link from "next/link";

interface NavigationLink {
  label: string;
  href: string;
}

interface SiteNavProps {
  links: NavigationLink[];
}

export default function SiteNav({ links }: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav-shell" aria-label="Main navigation">
      <div className="nav-inner">
        <Link href="#main-content" className="skip-link">
          Skip to content
        </Link>
        <Link href="/" className="brand" aria-label="Go to homepage">
          <span className="brand-mark">OD</span>
          <span>Oluwademilade</span>
        </Link>
        <div className="nav-links">
          {links.map((link) => (
            <Link href={link.href} key={link.label}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/about" className="nav-cta">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
        </button>
        <div
          id="mobile-navigation"
          className={`mobile-menu${menuOpen ? " is-open" : ""}`}
          hidden={!menuOpen}
        >
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.label}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
