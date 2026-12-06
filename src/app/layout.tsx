import type { Metadata, Viewport } from "next";
import { ContactDock } from "@/components/ContactDock";
import { Footer } from "@/components/Footer";
import { AskAI } from "@/components/ask/AskAI";
import { MobileDock } from "@/components/MobileDock";
import { Nav } from "@/components/Nav";
import { themeScript } from "@/components/ThemeToggle";
import { JsonLd, personJsonLd } from "@/lib/jsonld";
import { SITE_URL, profile } from "@/content/profile";
import { plain } from "@/lib/format";
import { mono, serif } from "./fonts";
import "./globals.css";

const description = plain(profile.description);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name}: ${profile.field}`,
    template: `%s | ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/agents.md", "application/json": "/agents.json" },
  },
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
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MobileDock />
        <ContactDock />
        <AskAI />
        <JsonLd data={personJsonLd()} />
      </body>
    </html>
  );
}
