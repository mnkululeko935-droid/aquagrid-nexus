
import SectionPage from "@/components/SectionPage";

export const metadata = {
  title: "Secure Login"
};

export default function LoginPage() {
  return (
    <SectionPage
      eyebrow="SECURE ACCESS"
      title="Welcome back"
      description="Access the Municipal Connect platform through your authorised account."
    >
      <div
        className="card"
        style={{
          maxWidth: 520,
          margin: "0 auto",
          padding: 30
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 25 }}>
          <span className="badge">MUNICIPAL CONNECT</span>
          <h2 style={{ marginTop: 15 }}>
            Account login
          </h2>
          <p>
            Sign-in functionality will be activated
            when secure authentication is integrated.
          </p>
        </div>

        <form>
          <div style={{ marginBottom: 20 }}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
              disabled
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              disabled
            />
          </div>

          <button
            type="button"
            className="button button-primary"
            disabled
            style={{ width: "100%", opacity: 0.6 }}
          >
            Login unavailable in demonstration
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: 25 }}>
          <p>New to Municipal Connect?</p>
          <a href="/register" className="button button-secondary">
            Create an account
          </a>
        </div>
      </div>

      <div className="card" style={{ marginTop: 25 }}>
        <h3>Security notice</h3>
        <p>
          This is currently a demonstration interface.
          No passwords are collected or authenticated.
          Secure account registration, password protection
          and role-based access will be implemented
          separately.
        </p>
      </div>
    </SectionPage>
  );
}
