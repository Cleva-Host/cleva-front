import type { Metadata } from "next";
import { LegacyScripts } from "@/components/layout/LegacyScripts";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/" }),
  robots: { index: true, follow: true },
  icons: { shortcut: "/assets/images/fav.png" },
  appleWebApp: { capable: true },
};

const FONT_URLS = [
  "https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700;800&display=swap",
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,500;0,600;0,700;1,400;1,800&display=swap",
  "https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,100..900;1,100..900&display=swap",
];

const THEME_STYLESHEETS = [
  "/assets/css/plugins.min.css",
  "/assets/css/plugins/fontawesome.min.css",
  "/assets/css/style.css",
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* plain <link>s, not next/font: the theme CSS references these family names directly */}
        {[...FONT_URLS, ...THEME_STYLESHEETS].map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      {/* className is set per page by <BodyClass>, and the theme scripts add classes too */}
      <body suppressHydrationWarning>
        {children}
        <LegacyScripts />
      </body>
    </html>
  );
}
