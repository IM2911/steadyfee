import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { ADSENSE_CLIENT, ADSENSE_SCRIPT_SRC } from "@/lib/adsense";
import { SITE } from "@/lib/site";
import "./globals.css";

// The pairing dealt by taste-skill (start.mjs, software): Schibsted Grotesk for text and headings, JetBrains Mono for figures.
// next/font self-hosts both at build time, so no request goes to Google Fonts.
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap", weight: ["400", "500", "600"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", siteName: SITE.name, locale: "en", url: "/", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image", images: ["/share.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  // AdSense site verification. The static home page carries the same tag (scripts/sync-adsense.mjs).
  ...(ADSENSE_CLIENT && { other: { "google-adsense-account": ADSENSE_CLIENT } }),
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} ${mono.variable}`}>
      <head>
        {/* A plain async tag, as AdSense asks. It also loads Google's consent message for EEA, UK and Swiss visitors. */}
        {ADSENSE_SCRIPT_SRC && <script async src={ADSENSE_SCRIPT_SRC} crossOrigin="anonymous" />}
      </head>
      <body className="flex min-h-screen flex-col antialiased">{children}</body>
    </html>
  );
}
