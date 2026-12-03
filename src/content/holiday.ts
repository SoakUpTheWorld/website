/*
  HOLIDAYS AROUND THE WORLD — the 8 oz seasonal candles.
  (Label artwork and product photos are set in images.ts — use the same slug.)

  PRICE AND WAX COLORS ARE PLACEHOLDERS — confirm before launch.
*/
export const holidayPrice = 16;

export const holidayPage = {
  eyebrow: "Seasonal · 8 oz jars",
  title: "Holidays Around the World",
  intro:
    "Every winter, somewhere, someone is lighting something. These four 8 oz candles carry the scent of a holiday tradition from a different corner of Europe.",
  note: "Photos shown are placeholders until the real jars are photographed. The labels are the real labels. 8 oz · 60+ hours · paraffin / soy blend.",
};

export type HolidayCandle = {
  slug: string;
  name: string;
  country: string;
  scentNotes: string[];
  story: string;
  waxName: string;
  waxHex: string;
};

export const holidayCandles: HolidayCandle[] = [
  {
    slug: "bratapfel",
    name: "Bratapfel at the Market",
    country: "Germany",
    scentNotes: ["Apple", "Maple", "Walnut", "Fire"],
    story: "Inspired by Bratapfel, a baked apple dessert found at Christkindlesmarkts in Germany.",
    waxName: "Cranberry",
    waxHex: "#8e2b3a",
  },
  {
    slug: "first-snowfall",
    name: "First Snowfall",
    country: "Sweden",
    scentNotes: ["Amber", "Oakmoss", "Nordic Night"],
    story: "Inspired by the festival of lights celebration held in early winter in St. Lucia, Sweden.",
    waxName: "Winter Blue",
    waxHex: "#6f8fcf",
  },
  {
    slug: "viennese-cookie",
    name: "Viennese Cookie",
    country: "Austria",
    scentNotes: ["Vanilla", "Snickerdoodle"],
    story: "Inspired by Vanillekipferl, a traditional Austrian crescent cookie baked for the holidays.",
    waxName: "Vanilla Cream",
    waxHex: "#efe4cf",
  },
  {
    slug: "the-first-tree",
    name: "The First Tree",
    country: "France",
    scentNotes: ["Fraser Fir", "Alpine Balsam"],
    story: "Inspired by Europe's earliest decorated tree in 1605 from Strasbourg, France.",
    waxName: "Evergreen",
    waxHex: "#2e6a46",
  },
];

export const getHolidayCandle = (slug: string) => holidayCandles.find((c) => c.slug === slug);
