import { site } from "./site";

/* HOME PAGE TEXT */
export const home = {
  hero: {
    eyebrow: "Soak Up The World",
    headline: site.tagline, // change it in site.ts
    lede: "Small-batch candles named for the headlands, islands and rain-soaked afternoons that allow you to revisit them or to finally visit them.",
    // The first button is gold; the others are outlined. An href starting with # scrolls down this page.
    // For now the only button leads to custom orders. To bring the others back, add these lines:
    //   { label: "Shop the Collection", href: "#collection" },
    //   { label: "Shop Seasonal", href: "#seasonal" },
    //   { label: "Ask about a trip", href: "/travel" },
    ctas: [{ label: "Start a custom order", href: "/batches" }],
  },

  // The "we're new" note at the top of the page. Delete this block (or set it to null) to remove it.
  newNotice: {
    label: "We're new",
    text: "Soak Up the World just opened and we're still building out the site. More candles, destinations and features are on the way — thanks for being here at the start.",
  } as { label: string; text: string } | null,

  // The highlighted section right under the hero.
  batches: {
    eyebrow: "Custom candle orders",
    title: "Candles made for your occasion",
    text: "Planning a baby shower, wedding, bachelorette or birthday? We pour a batch with your name, your scents and your colors, so the favor feels like it belongs to the day.",
    points: [
      "Your label wording, scents and colors",
      "8 oz glass jars or 8 oz tins",
      `Local pick-up, or delivery within ${site.delivery.radiusMiles} miles of ${site.delivery.from}`,
    ],
    cta: { label: "Start a custom order", href: "/batches" },
  },

  // Row 1. Every candle in src/content/candles.ts appears here (rows wrap as you add more).
  collection: {
    title: "The collection",
    hint: "Every stock candle can be renamed, poured in a different wax color, and carry your own label image — set that when you customize.",
  },

  // Row 2. Every candle in src/content/holiday.ts appears here.
  seasonal: {
    title: "Holidays Around the World",
    text: "Four candles, four traditions: a German Christmas market, a Swedish festival of lights, an Austrian cookie tin and Europe's first decorated tree.",
  },

  // "Build your own" section — only appears if site.features.customBuilder is true (see site.ts).
  custom: {
    eyebrow: "Made to order",
    title: "Build your own",
    body: "Layer up to three scents, choose a wax color, a container and a size. Good for gifts or bottling one specific trip. We confirm the details and the price by email before anything is poured.",
    steps: [
      { title: "Scent", text: "Up to three notes from the library." },
      { title: "Look", text: "Wax color and a container." },
      { title: "Size", text: "8 oz or 12 oz, then we reach out." },
    ],
    cta: { label: "Start a custom candle", href: "/candles/custom" },
  },

  // The card under "More from SOTW".
  more: {
    title: "More from SOTW",
    travel: {
      eyebrow: "Itineraries",
      title: "Travel advice",
      stat: "30+",
      statLabel: "countries visited",
      text: "Heading somewhere we've been? Let us build your itinerary, day by day.",
      cta: "Plan your trip →",
    },
  },

  story: {
    eyebrow: "Our story",
    title: "Candles that take you there.",
    text: "Soak Up the World started with a simple idea: some places stay with you, and some you may never get to. We've been to more than 30 countries, and every candle is our attempt to bottle a little of one, so you can go back, or go for the first time.",
    cta: { label: "About us", href: "/about" },
  },
};
