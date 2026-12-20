
import Link from "next/link";

export default function SectionPage({
  eyebrow = "AQUAGRID NEXUS",
  title,
  description,
  children,
  actions
}) {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <span className="badge">{eyebrow}</span>

          <h1 style={{ marginTop: 15 }}>
            {title}
          </h1>

          <p>{description}</p>

          {actions && (
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 22
              }}
            >
              {actions}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          {children || (
            <div className="card">
              <h3>Module development in progress</h3>
              <p>
                This module is part of the AquaGrid Nexus
                demonstration platform. Its functionality
                will be introduced during development.
              </p>

              <Link
                href="/"
                className="btn btn-primary"
                style={{ marginTop: 20 }}
              >
                Return to homepage
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
