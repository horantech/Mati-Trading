import { Inter, Noto_Sans_Ethiopic } from "next/font/google";

/**
 * Inter for all website text: a sober, highly readable sans for a corporate trading company.
 * (The DMIT brand deck names Unbounded; it was tried on the site and rejected as too playful.
 * The logo keeps its own lettering as vector artwork.) Variable font: one file, every weight.
 */
export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

/** Amharic (Ge'ez script) — Inter has no Ethiopic glyphs. */
export const ethiopicSans = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-ethiopic-sans",
  display: "swap",
  preload: false,
});

export const fontVariables = [inter.variable, ethiopicSans.variable].join(" ");
