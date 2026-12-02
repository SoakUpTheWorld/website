import { site } from "./site";

/*
  ABOUT PAGE TEXT — DRAFT. Replace the paragraphs with your own story;
  each line in "paragraphs" becomes one paragraph on the page.
*/
export const about = {
  eyebrow: "About us",
  title: "Soak up the world, one room at a time.",
  paragraphs: [
    "Soak Up the World started with a simple idea: the places that change you are usually the ones where you slowed down. A headland in the rain, a market in December, a kitchen that smelled like something baking.",
    "We've been to more than 30 countries, and we keep coming home wanting to hold on to a little of each. So we pour candles. Each one is named for a place or a tradition, and built around the scents that belong to it — Moss, Sea and Beachwood for the Dingle Peninsula; Apple, Maple and Walnut for a German Christmas market.",
    "Everything is hand-poured in small batches in a paraffin / soy blend. An 8 oz candle burns for 60+ hours, a 12 oz for 80+. We offer local pick-up and delivery only, so every order is confirmed with a real conversation.",
    "Beyond candles, we make custom batches for showers, weddings and parties, and we love helping friends plan their own trips — itineraries are something of a hobby.",
  ],
  buttons: [
    { label: "Shop the candles", href: "/candles", style: "primary" },
    { label: "Ask about a trip", href: "/travel", style: "outline" },
  ] as { label: string; href: string; style: "primary" | "outline" }[],

  /* The little fact list beside the story. */
  facts: [
    { label: "Countries visited", value: "30+" },
    { label: "Poured", value: "Small batches, by hand" },
    { label: "Wax", value: site.wax },
    { label: "8 oz / 12 oz burn", value: "60+ / 80+ hours" },
    { label: "Fulfilment", value: "Local pick-up & delivery" },
  ],
};
