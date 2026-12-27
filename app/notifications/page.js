
import SectionPage from "@/components/SectionPage";

export const metadata = {
  title: "Notifications and Announcements"
};

const announcements = [
  {
    category: "SERVICE INFORMATION",
    title: "Municipal service updates",
    description:
      "Residents will be able to access important service announcements and infrastructure updates through this platform.",
    date: "Demonstration notice"
  },
  {
    category: "COMMUNITY",
    title: "Community engagement",
    description:
      "Municipal Connect is designed to support communication between residents and municipal service departments.",
    date: "Demonstration notice"
  },
  {
    category: "SAFETY AND ENVIRONMENT",
    title: "Environmental reporting",
    description:
      "Residents will be able to report environmental concerns and infrastructure issues through the reporting portal.",
    date: "Demonstration notice"
  }
];

export default function NotificationsPage() {
  return (
    <SectionPage
      eyebrow="COMMUNITY INFORMATION"
      title="Notifications and announcements"
      description="A central information space for municipal announcements, service notices and community updates."
    >
      <div className="card">
        <span className="badge">COMMUNITY UPDATES</span>
        <h2 style={{ marginTop: 15 }}>
          Stay informed. Stay connected.
        </h2>
        <p>
          Municipal Connect aims to make important
          municipal information easier for residents
          to access.
        </p>
      </div>

      <div style={{ marginTop: 30 }}>
        <h2>Latest announcements</h2>

        <div className="grid" style={{ marginTop: 20 }}>
          {announcements.map((item, index) => (
            <article className="card" key={index}>
              <span className="badge">{item.category}</span>
              <h3 style={{ marginTop: 15 }}>
                {item.title}
              </h3>
              <p style={{ marginTop: 12 }}>
                {item.description}
              </p>
              <p style={{ marginTop: 15, fontSize: 13 }}>
                {item.date}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 25 }}>
        <h3>Important information</h3>
        <p>
          These are demonstration announcements, not
          verified official notices from Victor Khanye
          Local Municipality.
        </p>
      </div>
    </SectionPage>
  );
}
