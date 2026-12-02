/*
  FONTS — the site uses exactly two fonts, both from Google Fonts.

  To change a font: replace the "family" name with any font from
  https://fonts.google.com (exactly as it's spelled there) and list the weights
  you want to use. Save, and every page updates.

    display = headings        body = everything else
*/
export const fonts = {
  display: { family: "Libre Caslon Text", weights: [400, 700], fallback: "Georgia, serif" },
  body: { family: "Hanken Grotesk", weights: [400, 500, 600, 700], fallback: "ui-sans-serif, system-ui, sans-serif" },
};

/* ---- Below this line is plumbing; you shouldn't need to edit it. ---- */

const family = (f: { family: string; weights: number[] }) =>
  `family=${encodeURIComponent(f.family).replace(/%20/g, "+")}:wght@${f.weights.join(";")}`;

/** The Google Fonts stylesheet that loads both fonts. */
export const fontStylesheetHref = `https://fonts.googleapis.com/css2?${family(fonts.display)}&${family(fonts.body)}&display=swap`;

/** CSS variables the rest of the site reads (see tailwind.config.ts). */
export const fontCssVariables = {
  "--font-display": `"${fonts.display.family}", ${fonts.display.fallback}`,
  "--font-body": `"${fonts.body.family}", ${fonts.body.fallback}`,
} as Record<string, string>;
