
import SectionPage from "@/components/SectionPage";

export const metadata = {
  title: "Contact and Support"
};

export default function ContactPage() {
  return (
    <SectionPage
      eyebrow="HELP AND SUPPORT"
      title="Contact Municipal Connect"
      description="Find information about the platform and how residents can engage with its support services."
    >
      <div className="grid grid-2">
        <div className="card">
          <span className="badge">RESIDENT SUPPORT</span>
          <h2 style={{ marginTop: 15 }}>
            Need assistance?
          </h2>
          <p>
            Municipal Connect is being developed to
            help residents access municipal information,
            report service concerns and follow proposed
            incident management processes.
          </p>
          <a
            href="/report"
            className="button button-primary"
            style={{ marginTop: 20 }}
          >
            Report an issue
          </a>
        </div>

        <div className="card">
          <span className="badge">PLATFORM INFORMATION</span>
          <h2 style={{ marginTop: 15 }}>
            About this project
          </h2>
          <p>
            Municipal Connect is a digital platform
            concept developed for the Victor Khanye
            Local Municipality context.
          </p>
          <a
            href="/about"
            className="button button-secondary"
            style={{ marginTop: 20 }}
          >
            Learn about us
          </a>
        </div>
      </div>

      <div className="card" style={{ marginTop: 25 }}>
        <h2>Contact information</h2>
        <p style={{ marginTop: 12 }}>
          Official support contact details will be
          published once the platform's support
          arrangements have been established.
        </p>
        <p style={{ marginTop: 12 }}>
          Please do not submit passwords, identity
          numbers or other sensitive personal information
          through this demonstration website.
        </p>
      </div>
    </SectionPage>
  );
}
