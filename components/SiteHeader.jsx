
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
    <header
      style={{
        background: "white",
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}
    >
      <div
        className="container"
        style={{
          minHeight: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12
          }}
          onClick={() => setMenuOpen(false)}
        >
          <span
            style={{
              background: "var(--navy)",
              color: "white",
              width: 43,
              height: 43,
              display: "grid",
              placeItems: "center",
              borderRadius: 10,
              fontWeight: 800,
              fontSize: 19
            }}
          >
            AN
          </span>

          <span>
            <strong
              style={{
                display: "block",
                color: "var(--navy)",
                letterSpacing: 0.5
              }}
            >
              AQUAGRID NEXUS
            </strong>
            <small style={{ color: "var(--muted)" }}>
              Intelligent Infrastructure
            </small>
          </span>
        </Link>

        <button
          className="btn btn-secondary"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          style={{ display: "none" }}
        >
          Menu
        </button>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            flexWrap: "wrap"
          }}
          className="desktop-navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "var(--text)"
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/login" className="btn btn-primary">
          Portal Login
        </Link>
      </div>
    </header>
  );
}
