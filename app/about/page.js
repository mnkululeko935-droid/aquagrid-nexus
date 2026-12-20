
import SectionPage from "@/components/SectionPage";
import { municipality } from "@/lib/demo-data";

const objectives = [
  {
    title: "Infrastructure Visibility",
    description:
      "Improve visibility of water and electricity service information."
  },
  {
    title: "Community Participation",
    description:
      "Give residents a structured way to communicate infrastructure incidents."
  },
  {
    title: "Municipal Coordination",
    description:
      "Support incident verification, assignment and maintenance coordination."
  },
  {
    title: "Data Intelligence",
    description:
      "Prepare for geographic analysis, reporting and predictive infrastructure insights."
  }
];

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <SectionPage
      eyebrow="ABOUT THE PLATFORM"
      title="Connecting infrastructure and communities"
      description="AquaGrid Nexus is a digital municipal infrastructure management platform concept designed to connect residents, municipal teams and infrastructure operations."
    >
      <div className="grid grid-2">
        <div className="card">
          <span className="badge">OUR VISION</span>
          <h2 style={{ marginTop: 15 }}>
            Smarter infrastructure management
          </h2>
          <p style={{ marginTop: 12 }}>
            Our vision is to support more connected,
            transparent and responsive infrastructure
            management through accessible digital technology.
          </p>
        </div>

        <div className="card">
          <span className="badge">DEMONSTRATION AREA</span>
          <h2 style={{ marginTop: 15 }}>
            {municipality.name}
          </h2>
          <p style={{ marginTop: 12 }}>
            {municipality.demonstrationArea},{" "}
            {municipality.province}, {municipality.country}.
          </p>
          <p style={{ marginTop: 10 }}>
            This is the intended initial demonstration context,
            not an official municipal partnership.
          </p>
        </div>
      </div>

      <div style={{ marginTop: 35 }}>
        <h2>Our objectives</h2>
        <div
          className="grid grid-2"
          style={{ marginTop: 20 }}
        >
          {objectives.map((item, index) => (
            <div className="card" key={item.title}>
              <span className="badge">
                OBJECTIVE 0{index + 1}
              </span>
              <h3 style={{ marginTop: 15 }}>
                {item.title}
              </h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 30 }}>
        <h3>Development status</h3>
        <p>
          AquaGrid Nexus is currently a demonstration
          prototype in development. Live municipal
          integrations, operational infrastructure sensors
          and production services are not yet connected.
        </p>
      </div>
    </SectionPage>
  );
}
