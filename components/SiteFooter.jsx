import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid grid-3">
          <div>
            <h2>Municipal Connect</h2>

            <p>
              Connecting communities with municipal
              services through accessible digital
              technology.
            </p>
          </div>

          <div>
            <h3>Platform</h3>

            <p>
              <Link href="/about">About us</Link>
            </p>

            <p>
              <Link href="/status">Service information</Link>
            </p>

            <p>
              <Link href="/map">Municipal map</Link>
            </p>

            <p>
              <Link href="/report">Report an issue</Link>
            </p>
          </div>

          <div>
            <h3>Information</h3>

            <p>
              <Link href="/contact">Contact</Link>
            </p>

            <p>
              <Link href="/login">Portal login</Link>
            </p>

            <p>
              <Link href="/register">Create account</Link>
            </p>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #594736",
            marginTop: 35,
            paddingTop: 22
          }}
        >
          <p>
            © {new Date().getFullYear()} Municipal Connect.
            All rights reserved.
          </p>

          <p style={{ fontSize: 12 }}>
            Digital municipal services demonstration platform.
          </p>
        </div>
      </div>
    </footer>
  );
}
