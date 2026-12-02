/*
  FONTS — the site uses exactly two fonts.

  To change a font: replace the font name in the import and the call below
  (any family from https://fonts.google.com works — use underscores for spaces,
  e.g. "Playfair_Display"), and list the weights you want.

  display = headings          body = everything else
*/
import { Libre_Caslon_Text, Hanken_Grotesk } from "next/font/google";

export const displayFont = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

export const bodyFont = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
