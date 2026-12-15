import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "./globals.css";

export const metadata = {
  title: { default: "Jason Lin · TDM 155AI Portfolio", template: "%s · Jason Lin · TDM 155AI" },
  description: "My portfolio for TDM 155AI (Media Production in the Age of AI, Fall 2026): weekly work, my midterm, and my final projects.",
};

export const viewport = {
  colorScheme: "light",
  themeColor: "#f7f3ea",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
