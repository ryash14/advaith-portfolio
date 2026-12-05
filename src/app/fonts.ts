import { IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";

/**
 * Source Serif 4 (Adobe, OFL), self-hosted. The Google Fonts build strips
 * small caps, old-style figures and the ₂ glyph, which this site needs.
 * Subset with pyftsubset; see DESIGN.md.
 */
export const serif = localFont({
  src: [
    { path: "./fonts/SourceSerif4-Roman.woff2", style: "normal", weight: "200 900" },
    { path: "./fonts/SourceSerif4-Italic.woff2", style: "italic", weight: "200 900" },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Iowan Old Style", "Palatino", "Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

/** Data only: dates, coordinates, DOIs, times. */
export const mono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
