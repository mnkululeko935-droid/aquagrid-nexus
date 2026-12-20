
import SectionPage from "@/components/SectionPage";
import { demoIncidents, serviceCategories } from "@/lib/demo-data";

export const metadata = {
  title: "Service Status"
};

export default function StatusPage() {
  return (
    <SectionPage
      eyebrow="SERVICE INFORMATION"
      title="Infrastructure service status"
      description="Explore illustrative electricity and water service records for the AquaGrid Nexus demonstration environment."
    >
      <div
        className="card"
        style={{ marginBottom: 25 }}
      >
        <span className="badge">
          DEMONSTRATION DATA ONLY
        </span>
        <h3 style={{ marginTop: 12 }}>
          No live municipal connection
        </h3>
        <p>
          The records displayed below are examples.
          They do not represent verified outages,
          restoration estimates or live infrastructure conditions.
        </p>
      </div>

      <div className="grid grid-2">
        {serviceCategories.map((service) => {
          const records = demoIncidents.filter(
            (incident) => incident.category === service.name
          );

          return (
            <div className="card" key={service.id}>
              <span style={{ fontSize: 32 }}>
                {service.icon}
              </span>

              <h2 style={{ marginTop: 12 }}>
                {service.name}
              </h2>

              <p>{service.description}</p>

              <div
                style={{
                  marginTop: 20,
                  padding: 15,
                  background: "var(--background)",
                  borderRadius: 8
                }}
              >
                <strong>
                  {records.length}
                </strong>
                <p>Illustrative incident records</p>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 35 }}>
        <h2>Demonstration incident register</h2>

        <div
          className="table-wrapper"
          style={{ marginTop: 18 }}
        >
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Category</th>
                <th>Location</th>
                <th>Priority</th>
                <th>Record status</th>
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
    </SectionPage>
  );
}
