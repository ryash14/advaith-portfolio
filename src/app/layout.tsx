import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd, personJsonLd } from "@/lib/jsonld";
import { SITE_URL, profile } from "@/content/profile";
import { plain } from "@/lib/format";
import "./globals.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  style: "normal",
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

// Italics appear only below the fold (roles, journal names), so they are not preloaded.
const serifItalic = Source_Serif_4({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  variable: "--font-serif-italic",
  display: "swap",
  preload: false,
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const description = plain(profile.description);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name}: ${profile.field}`,
    template: `%s | ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: profile.name,
    description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: profile.name, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1a26" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${serifItalic.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={personJsonLd()} />
      </body>
    </html>
  );
}
