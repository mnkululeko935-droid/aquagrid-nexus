import SectionPage from "@/components/SectionPage";
import { demoIncidents } from "@/lib/demo-data";

export const metadata = {
  title: "Municipal Administration"
};

const functions = [
  {
    title: "Incident Management",
    description: "Review, categorise and coordinate reported municipal service incidents."
  },
  {
    title: "Department Coordination",
    description: "Support communication between municipal departments and operational teams."
  },
  {
    title: "Service Announcements",
    description: "Prepare and publish authorised community service notices."
  },
  {
    title: "Performance Monitoring",
    description: "Review incident trends, maintenance activities and service performance."
  }
];

export default function MunicipalityPage() {
  return (
    <SectionPage
      eyebrow="MUNICIPAL OPERATIONS"
      title="Municipal administration portal"
      description="A proposed operational workspace for authorised municipal personnel to coordinate service delivery and infrastructure incident management."
    >
      <div className="card">
        <span className="badge">ADMINISTRATION DEMONSTRATION</span>
        <h2 style={{ marginTop: 15 }}>
          Municipal operations overview
        </h2>
        <p>
          This interface demonstrates the proposed
          administrative structure. It is not connected
          to Victor Khanye Local Municipality systems
          or official municipal records.
        </p>
      </div>

      <div className="grid grid-2" style={{ marginTop: 25 }}>
        <div className="card">
          <h3>Illustrative incident records</h3>
          <p style={{ fontSize: 34, fontWeight: 700 }}>
            {demoIncidents.length}
          </p>
          <p>Sample records in the demonstration environment.</p>
        </div>

        <div className="card">
          <h3>Operational focus</h3>
          <p>
            Incident verification, departmental routing,
            maintenance coordination and service communication.
          </p>
        </div>
      </div>

      <div style={{ marginTop: 35 }}>
        <h2>Proposed administrative functions</h2>

        <div className="grid grid-2" style={{ marginTop: 20 }}>
          {functions.map((item) => (
            <div className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p style={{ marginTop: 12 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 25 }}>
        <h3>Access control</h3>
        <p>
          Production access will require authenticated
          municipal accounts, assigned permissions and
          recorded administrative activity.
        </p>
      </div>
    </SectionPage>
  );
}
