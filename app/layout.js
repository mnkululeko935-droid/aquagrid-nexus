import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: {
    default: "Municipal Connect",
    template: "%s | Municipal Connect"
  },
  description:
    "Connecting communities with municipal services through accessible digital technology.",
  applicationName: "Municipal Connect"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070D14"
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
