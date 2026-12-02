/*
  STOCK CANDLES — the four 12 oz candles. To add a candle, copy one block.
  (Photos live in images.ts under "stockPhotos" — use the same slug.)
*/
export const stockPrice = 20;

export const collectionPage = {
  title: "Candles",
  intro:
    "Every candle is hand-poured in a paraffin / soy blend. Stock candles are 12 oz and $20 — you can rename them, change the wax color, and send us your own label image.",
  customBox: {
    title: "Something more personal",
    text: "Build a candle from scratch — your scents, your color, your container and size.",
    cta: "Build a custom candle",
  },
};

export type StockCandle = {
  slug: string;
  name: string;
  place: string;
  coordinates: string;
  blurb: string;
  scentNotes: string[];
  /** Must match a color name in options.ts */
  defaultColor: string;
};

export const stockCandles: StockCandle[] = [
  {
    slug: "dingle-peninsula",
    name: "Dingle Peninsula",
    place: "County Kerry, Ireland",
    coordinates: "52.14° N · 10.27° W",
    blurb: "Green cliffs dropping into a cold Atlantic, salt on the wind, and the smell of rain that never quite leaves.",
    scentNotes: ["Moss", "Sea", "Beachwood"],
    defaultColor: "Green",
  },
  {
    slug: "costa-rica",
    name: "Costa Rica",
    place: "Central America",
    coordinates: "9.75° N · 83.75° W",
    blurb: "Warm afternoons in the rainforest, ripe fruit on the table, and a downpour that clears in ten minutes.",
    scentNotes: ["Passionfruit", "Pineapple", "Rain"],
    defaultColor: "Golden Yellow",
  },
  {
    slug: "skye",
    name: "Skye",
    place: "Inner Hebrides, Scotland",
    coordinates: "57.27° N · 6.22° W",
    blurb: "A dram by the fire after a long walk in the hills, with woodsmoke and cedar hanging in the air.",
    scentNotes: ["Whiskey", "Fire", "Cedarwood"],
    defaultColor: "Golden Brown",
  },
  {
    slug: "depot-bay",
    name: "Depot Bay",
    place: "Oregon Coast, USA",
    coordinates: "44.81° N · 124.06° W",
    blurb: "Fir trees meeting the sea, fog rolling over the harbor, and driftwood bleached smooth on the sand.",
    scentNotes: ["Fraser Fir", "Sea", "Beachwood"],
    defaultColor: "Deep Green",
  },
];

export function getStockCandle(slug: string) {
  return stockCandles.find((c) => c.slug === slug);
}
