
import Link from "next/link";

const services = [
  {
    name: "Electricity",
    status: "Sample data",
    description: "Demonstration electricity service information.",
    icon: "⚡",
    color: "electricity"
  },
  {
    name: "Water",
    status: "Sample data",
    description: "Demonstration water service information.",
    icon: "💧",
    color: "water"
  }
];

const features = [
  {
    title: "Community Reporting",
    description:
      "Give residents a central place to report and track infrastructure incidents.",
    href: "/report",
    icon: "📋"
  },
  {
    title: "Geographic Intelligence",
    description:
      "Visualise demonstration incidents and infrastructure information geographically.",
    href: "/map",
    icon: "🗺️"
  },
  {
    title: "Municipal Management",
    description:
      "Provide municipal teams with a structured incident management environment.",
    href: "/municipality",
    icon: "🏛️"
  },
  {
    title: "Infrastructure Analytics",
    description:
      "Explore sample service trends and infrastructure performance indicators.",
    href: "/analytics",
    icon: "📊"
  }
];

const incidents = [
  {
    reference: "DEMO-001",
    service: "Electricity",
    location: "Delmas demonstration area",
    status: "Sample incident"
  },
  {
    reference: "DEMO-002",
    service: "Water",
    location: "Victor Khanye demonstration area",
    status: "Sample incident"
  },
  {
    reference: "DEMO-003",
    service: "Infrastructure",
    location: "Delmas demonstration area",
    status: "Sample incident"
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <span className="badge">
            MUNICIPAL INFRASTRUCTURE TECHNOLOGY
          </span>

          <div style={{ marginTop: 25 }}>
            <h1>
              Intelligent Infrastructure.
              <br />
              Connected Communities.
            </h1>

            <p>
              A unified digital platform concept connecting
              communities, municipalities and infrastructure
              management through intelligent technology.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginTop: 25
              }}
            >
              <Link href="/report" className="btn btn-primary">
                Report an Incident →
              </Link>

              <Link href="/status" className="btn btn-secondary">
                Explore Service Status
              </Link>
            </div>
          </div>

          <div
            style={{
              marginTop: 55,
              padding: 16,
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 10,
              background: "rgba(255,255,255,0.06)"
            }}
          >
            <strong>DEMONSTRATION ENVIRONMENT</strong>
            <p style={{ marginTop: 5 }}>
              All service indicators and incident records on this
              prototype are illustrative sample data. They are
              not live municipal information.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="badge">SERVICE OVERVIEW</span>
            <h2 style={{ marginTop: 12 }}>
              Infrastructure at a glance
            </h2>
            <p>
              Explore the platform's water and electricity
              monitoring concepts.
            </p>
          </div>

          <div className="grid grid-2">
            {services.map((service) => (
              <div className="card" key={service.name}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <span style={{ fontSize: 32 }}>
                    {service.icon}
                  </span>
                  <span className="badge">
                    {service.status}
                  </span>
                </div>

                <h3 style={{ marginTop: 20 }}>
                  {service.name}
                </h3>

                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div className="section-heading">
            <span className="badge">PLATFORM CAPABILITIES</span>
            <h2 style={{ marginTop: 12 }}>
              One connected infrastructure environment
            </h2>
            <p>
              Designed to support better coordination,
              transparency and infrastructure management.
            </p>
          </div>

          <div className="grid grid-4">
            {features.map((feature) => (
              <Link
                href={feature.href}
                className="card"
                key={feature.title}
              >
                <span style={{ fontSize: 30 }}>
                  {feature.icon}
                </span>

                <h3 style={{ marginTop: 16 }}>
                  {feature.title}
                </h3>

                <p>{feature.description}</p>

                <div
                  style={{
                    marginTop: 18,
                    color: "var(--teal)",
                    fontWeight: 700
                  }}
                >
                  Explore module →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="badge">DEMONSTRATION RECORDS</span>
            <h2 style={{ marginTop: 12 }}>
              Recent incident examples
            </h2>
            <p>
              These fictional records demonstrate how incident
              information could appear on the platform.
            </p>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Service</th>
                  <th>Location</th>
                  <th>Record type</th>
                </tr>
              </thead>

              <tbody>
                {incidents.map((incident) => (
                  <tr key={incident.reference}>
                    <td>{incident.reference}</td>
                    <td>{incident.service}</td>
                    <td>{incident.location}</td>
                    <td>{incident.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: 22 }}>
            <Link href="/status" className="btn btn-primary">
              View Service Status →
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "var(--navy)",
          textAlign: "center"
        }}
      >
        <div className="container">
          <h2 style={{ color: "white" }}>
            Building more connected communities.
          </h2>

          <p style={{ margin: "15px auto 25px", maxWidth: 650 }}>
            Discover how intelligent infrastructure management
            can support more responsive public services.
          </p>

          <Link href="/about" className="btn btn-primary">
            Discover AquaGrid Nexus →
          </Link>
        </div>
      </section>
    </main>
  );
}
