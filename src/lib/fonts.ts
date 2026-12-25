import { Noto_Sans_Ethiopic, Sora } from "next/font/google";

/**
 * Sora for all website text: geometric and slightly wide, so it echoes the DMIT logo lettering
 * while staying calm and serious. SemiBold headlines, Regular body.
 * (The brand deck names Unbounded; it read as too playful on the site.) Variable font: one file.
 */
export const sora = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sora",
  display: "swap",
});

/** Amharic (Ge'ez script) — Sora has no Ethiopic glyphs. */
export const ethiopicSans = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-ethiopic-sans",
  display: "swap",
  preload: false,
});

export const fontVariables = [sora.variable, ethiopicSans.variable].join(" ");
