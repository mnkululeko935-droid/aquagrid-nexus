import SectionPage from "@/components/SectionPage";
import { demoIncidents } from "@/lib/demo-data";

export const metadata = {
  title: "Dispatch Operations"
};

export default function DispatchPage() {
  return (
    <SectionPage
      eyebrow="FIELD OPERATIONS"
      title="Dispatch and response coordination"
      description="A proposed operational interface for coordinating municipal field teams, maintenance requests and infrastructure incidents."
    >
      <div className="card">
        <span className="badge">DISPATCH DEMONSTRATION</span>

        <h2 style={{ marginTop: 15 }}>
          Coordinating field response
        </h2>

        <p>
          The planned dispatch environment will allow
          authorised personnel to review incidents,
          coordinate response teams and monitor work orders.
        </p>
      </div>

      <div className="grid grid-2" style={{ marginTop: 25 }}>
        <div className="card">
          <h3>Sample incident queue</h3>
          <p style={{ fontSize: 34, fontWeight: 700 }}>
            {demoIncidents.length}
          </p>
          <p>Illustrative records awaiting operational workflow integration.</p>
        </div>

        <div className="card">
          <h3>Response coordination</h3>
          <p>
            Proposed coordination of teams, work assignments,
            incident priorities and resolution updates.
          </p>
        </div>
      </div>

      <div style={{ marginTop: 35 }}>
        <h2>Demonstration dispatch queue</h2>

        <div className="table-wrapper" style={{ marginTop: 18 }}>
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Department</th>
                <th>Location</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {demoIncidents.map((incident) => (
                <tr key={incident.id}>
                  <td>{incident.id}</td>
                  <td>{incident.category}</td>
                  <td>{incident.location}</td>
                  <td>{incident.priority}</td>
                  <td>{incident.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ marginTop: 25 }}>
        <h3>Future dispatch capabilities</h3>

        <ul>
          <li>Assign incidents to authorised response teams.</li>
          <li>Generate and manage maintenance work orders.</li>
          <li>Track technician progress and updates.</li>
          <li>Record evidence and resolution information.</li>
          <li>Connect dispatch activities with geographic mapping.</li>
        </ul>
      </div>
    </SectionPage>
  );
}
