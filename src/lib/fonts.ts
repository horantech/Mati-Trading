import { Montserrat, Noto_Sans_Ethiopic, Unbounded } from "next/font/google";

/**
 * DMIT "Step" identity: Unbounded for headlines, labels and the wordmark.
 * Unbounded is a wide display face, so long body copy stays in Montserrat for easy reading.
 */
export const unbounded = Unbounded({
  subsets: ["latin", "latin-ext"],
  // Variable font: one file covers every weight, from the light numerals to the ExtraBold headlines.
  variable: "--font-unbounded",
  display: "swap",
});

export const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

/** Amharic (Ge'ez script) — neither Latin face has Ethiopic glyphs. */
export const ethiopicSans = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-ethiopic-sans",
  display: "swap",
  preload: false,
});

export const fontVariables = [unbounded.variable, montserrat.variable, ethiopicSans.variable].join(" ");
