
import SectionPage from "@/components/SectionPage";

export const metadata = {
  title: "Resident Registration"
};

export default function RegisterPage() {
  return (
    <SectionPage
      eyebrow="JOIN MUNICIPAL CONNECT"
      title="Create your resident account"
      description="A proposed registration interface for residents who want to access Municipal Connect services."
    >
      <div
        className="card"
        style={{
          maxWidth: 580,
          margin: "0 auto",
          padding: 30
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 25 }}>
          <span className="badge">RESIDENT ACCESS</span>
          <h2 style={{ marginTop: 15 }}>
            Resident registration
          </h2>
          <p>
            Registration functionality will become
            available after secure authentication
            has been implemented.
          </p>
        </div>

        <form>
          <div style={{ marginBottom: 18 }}>
            <label htmlFor="fullname">
              Full name
            </label>
            <input
              id="fullname"
              name="fullname"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              disabled
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              disabled
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label htmlFor="phone">
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter your phone number"
              autoComplete="tel"
              disabled
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label htmlFor="password">
              Create password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create a secure password"
              autoComplete="new-password"
              disabled
            />
          </div>

          <div style={{ marginBottom: 22 }}>
            <label htmlFor="confirmPassword">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              autoComplete="new-password"
              disabled
            />
          </div>

          <button
            type="button"
            className="button button-primary"
            disabled
            style={{
              width: "100%",
              opacity: 0.6
            }}
          >
            Registration coming soon
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: 25 }}>
          <p>Already have an account?</p>
          <a
            href="/login"
            className="button button-secondary"
          >
            Sign in
          </a>
        </div>
      </div>

      <div className="card" style={{ marginTop: 25 }}>
        <h3>Privacy and security</h3>
        <p>
          This is a demonstration interface.
          Registration data is not collected or stored.
          Secure authentication, data protection and
          access controls will be implemented before
          real resident accounts are introduced.
        </p>
      </div>
    </SectionPage>
  );
}
