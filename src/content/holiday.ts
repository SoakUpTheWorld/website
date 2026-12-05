/*
  HOLIDAYS AROUND THE WORLD — the 8 oz seasonal candles.
  (Label artwork and product photos are set in images.ts — use the same slug.)

  WAX COLORS ARE STILL PLACEHOLDERS — confirm before launch.
*/
export const holidayPrice = 14; // each

// A multi-buy deal: any "quantity" seasonal candles together cost "price" (mix and match).
export const holidayDeal = { quantity: 2, price: 25 };

/** What n seasonal candles cost with the deal applied. */
export function holidayTotal(n: number): number {
  const bundles = Math.floor(n / holidayDeal.quantity);
  return bundles * holidayDeal.price + (n % holidayDeal.quantity) * holidayPrice;
}

export const holidayPage = {
  eyebrow: "Seasonal · 8 oz jars",
  title: "Holidays Around the World",
  intro:
    "Every winter, somewhere, someone is lighting something. These four 8 oz candles carry the scent of a holiday tradition from a different corner of Europe.",
  note: "8 oz · 60+ hours · paraffin / soy blend.",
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
