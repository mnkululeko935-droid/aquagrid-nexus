
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div
          className="grid grid-3"
          style={{ paddingBottom: 35 }}
        >
          <div>
            <h3 style={{ color: "white" }}>
              AQUAGRID NEXUS
            </h3>

            <p style={{ marginTop: 12 }}>
              Intelligent Infrastructure.
              Connected Communities.
              Sustainable Futures.
            </p>
          </div>

          <div>
            <h3 style={{ color: "white" }}>
              Platform
            </h3>

            <div style={{ display: "grid", gap: 9, marginTop: 14 }}>
              <Link href="/status">Service Status</Link>
              <Link href="/map">GIS Mapping</Link>
              <Link href="/report">Report an Incident</Link>
              <Link href="/analytics">Analytics</Link>
            </div>
          </div>

          <div>
            <h3 style={{ color: "white" }}>
              Information
            </h3>

            <div style={{ display: "grid", gap: 9, marginTop: 14 }}>
              <Link href="/about">About AquaGrid</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/login">Portal Login</Link>
              <Link href="/register">Registration</Link>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 22,
            display: "flex",
            justifyContent: "space-between",
            gap: 15,
            flexWrap: "wrap"
          }}
        >
          <p>
            © {new Date().getFullYear()} AQUAGRID NEXUS.
            All rights reserved.
          </p>

          <p>
            Developed by N.S. Mahlangu
          </p>
        </div>

        <p style={{ fontSize: 12, marginTop: 14 }}>
          Demonstration prototype. Service information and
          incident records are illustrative sample data,
          not verified live municipal information.
        </p>
      </div>
    </footer>
  );
}
