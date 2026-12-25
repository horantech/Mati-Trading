import { Noto_Sans_Ethiopic, Schibsted_Grotesk } from "next/font/google";

/**
 * Schibsted Grotesk for all website text: an editorial grotesque, crisp and confident,
 * built for a news and finance publisher. Bold headlines, Regular body.
 * (The brand deck names Unbounded; it read as too playful on the site.) Variable font: one file.
 */
export const schibsted = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-schibsted",
  display: "swap",
});

/** Amharic (Ge'ez script) — Schibsted Grotesk has no Ethiopic glyphs. */
export const ethiopicSans = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-ethiopic-sans",
  display: "swap",
  preload: false,
});

export const fontVariables = [schibsted.variable, ethiopicSans.variable].join(" ");
