import SectionPage from "@/components/SectionPage";
import { demoIncidents } from "@/lib/demo-data";

export const metadata = {
  title: "Electricity Services"
};

export default function ElectricityPage() {
  const incidents = demoIncidents.filter(
    (incident) => incident.category === "Electricity"
  );

  return (
    <SectionPage
      eyebrow="ELECTRICITY INFRASTRUCTURE"
      title="Electricity service management"
      description="A central demonstration space for electricity service information, incident visibility and infrastructure coordination."
    >
      <div className="card">
        <span className="badge">DEMONSTRATION ENVIRONMENT</span>
        <h2 style={{ marginTop: 15 }}>
          Electricity infrastructure overview
        </h2>
        <p>
          This section demonstrates how electricity-related
          incidents could be organised and monitored.
          It is not connected to live municipal or Eskom systems.
        </p>
      </div>

      <div className="grid grid-2" style={{ marginTop: 25 }}>
        <div className="card">
          <h3>Incident records</h3>
          <p style={{ fontSize: 32, fontWeight: 700 }}>
            {incidents.length}
          </p>
          <p>Illustrative electricity records</p>
        </div>

        <div className="card">
          <h3>Service focus</h3>
          <p style={{ marginTop: 12 }}>
            Outage visibility, maintenance coordination,
            fault reporting and restoration communication.
          </p>
        </div>
      </div>

      <div style={{ marginTop: 35 }}>
        <h2>Electricity incident register</h2>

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
                    No illustrative electricity records available.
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
