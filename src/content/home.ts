import { site } from "./site";

/* HOME PAGE TEXT */
export const home = {
  hero: {
    eyebrow: "SOTW · Candles",
    headline: "Bring the coastline home.",
    lede: "Small-batch candles poured in a paraffin / soy blend and named for the headlands, islands and rain-soaked afternoons that stay with you.",
    primaryCta: { label: "Shop the collection", href: "/candles" },
    secondaryCta: { label: "Build a custom candle", href: "/candles/custom" },
  },

  // The four facts strip under the hero.
  specs: [
    { label: "Wax", value: site.wax },
    { label: "8 oz burn", value: site.burnTime["8oz"] },
    { label: "12 oz burn", value: site.burnTime["12oz"] },
    { label: "Fulfilment", value: "Local pick-up & delivery only" },
  ],

  collection: {
    title: "The collection",
    caption: "4 places · 12 oz · $20",
    hint: "Every stock candle can be renamed, poured in a different wax color, and carry your own label image — set that when you customize.",
  },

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

  // The three cards under "More from SOTW".
  more: {
    title: "More from SOTW",
    holiday: {
      eyebrow: "8 oz · seasonal",
      title: "Holiday Around the World",
      text: "Four candles, four traditions: a German Christmas market, a Swedish festival of lights, an Austrian cookie tin and Europe's first decorated tree.",
      cta: "See the holiday candles →",
    },
    batches: {
      eyebrow: "Showers · weddings · favors",
      title: "Custom batches",
      text: "Your name, your scents, your colors — poured in a batch for the day you're planning.",
      cta: "Plan a batch →",
    },
    travel: {
      eyebrow: "Itineraries",
      title: "Travel advice",
      stat: "30+",
      statLabel: "countries visited",
      text: "Heading somewhere we've been? Tell us where and we'll help you plan it.",
      cta: "Ask us about a trip →",
    },
  },

  story: {
    eyebrow: "Our story",
    title: "Candles that remember the trip.",
    text: "Soak Up the World started with a simple idea: the places that change you are usually the ones where you slowed down. We've been to more than 30 countries, and every candle is our attempt to bottle a little of one of them.",
    cta: { label: "About us", href: "/about" },
  },
};
