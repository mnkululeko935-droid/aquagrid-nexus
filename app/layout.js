
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: {
    default: "AQUAGRID NEXUS",
    template: "%s | AQUAGRID NEXUS"
  },
  description:
    "Intelligent Infrastructure. Connected Communities. Sustainable Futures.",
  applicationName: "AQUAGRID NEXUS"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102b35"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-ZA">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
