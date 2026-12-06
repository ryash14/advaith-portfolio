import { Geist, Geist_Mono } from "next/font/google";

/** Interface and text face (Geist, OFL). The CSS variable keeps its old name so inner pages inherit it. */
export const serif = Geist({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

/** Data only: dates, coordinates, DOIs, times. */
export const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
