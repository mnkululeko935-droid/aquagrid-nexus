import SectionPage from "@/components/SectionPage";
import { demoIncidents } from "@/lib/demo-data";

export const metadata = {
  title: "Water Services"
};

export default function WaterPage() {
  const incidents = demoIncidents.filter(
    (incident) => incident.category === "Water"
  );

  return (
    <SectionPage
      eyebrow="WATER INFRASTRUCTURE"
      title="Water service management"
      description="A demonstration environment for water-related incident reporting, infrastructure visibility and maintenance coordination."
    >
      <div className="card">
        <span className="badge">DEMONSTRATION ENVIRONMENT</span>
        <h2 style={{ marginTop: 15 }}>
          Water infrastructure overview
        </h2>
        <p>
          AquaGrid Nexus is designed to support the
          organisation of water service information,
          reported leaks, supply interruptions and
          maintenance activities.
        </p>
        <p style={{ marginTop: 10 }}>
          No live water infrastructure sensors or municipal
          systems are currently connected.
        </p>
      </div>

      <div className="grid grid-2" style={{ marginTop: 25 }}>
        <div className="card">
          <h3>Incident records</h3>
          <p style={{ fontSize: 32, fontWeight: 700 }}>
            {incidents.length}
          </p>
          <p>Illustrative water records</p>
        </div>

        <div className="card">
          <h3>Service focus</h3>
          <p style={{ marginTop: 12 }}>
            Water interruptions, leak reporting,
            maintenance coordination and service updates.
          </p>
        </div>
      </div>

      <div style={{ marginTop: 35 }}>
        <h2>Water incident register</h2>

        <div className="table-wrapper" style={{ marginTop: 18 }}>
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Location</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {incidents.length > 0 ? (
                incidents.map((incident) => (
                  <tr key={incident.id}>
                    <td>{incident.id}</td>
                    <td>{incident.location}</td>
                    <td>{incident.priority}</td>
                    <td>{incident.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">
                    No illustrative water records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SectionPage>
  );
}
