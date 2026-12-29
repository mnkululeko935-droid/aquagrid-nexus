
"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service Status", href: "/status" },
  { label: "Electricity", href: "/electricity" },
  { label: "Water", href: "/water" },
  { label: "GIS Map", href: "/map" },
  { label: "Report Incident", href: "/report" }
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header-inner">

        <Link
          href="/"
          className="site-brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="site-brand-mark">MC</span>

          <span>
            <strong>MUNICIPAL CONNECT</strong>
            <small>Connecting Communities</small>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav className={`desktop-navigation ${menuOpen ? "mobile-open" : ""}`}>
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="button button-primary"
            onClick={() => setMenuOpen(false)}
          >
            Portal Login
          </Link>
        </nav>

      </div>
    </header>
  );
}
