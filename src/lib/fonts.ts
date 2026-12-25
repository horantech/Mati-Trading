import { Noto_Sans_Ethiopic, Unbounded } from "next/font/google";

/**
 * DMIT "Step" identity: one family, Unbounded — ExtraBold for headlines, Medium for reading.
 * Variable font: one file covers every weight.
 */
export const unbounded = Unbounded({
  subsets: ["latin", "latin-ext"],
  variable: "--font-unbounded",
  display: "swap",
});

/** Amharic (Ge'ez script) — Unbounded has no Ethiopic glyphs. */
export const ethiopicSans = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-ethiopic-sans",
  display: "swap",
  preload: false,
});

export const fontVariables = [unbounded.variable, ethiopicSans.variable].join(" ");
