/*
  ABOUT PAGE TEXT — each line in "paragraphs" becomes one paragraph on the page.
  The photo beside it is set in images.ts ("aboutPhoto").
*/
export const about = {
  eyebrow: "About us",
  title: "Soak up the world, one room at a time.",
  paragraphs: [
    "Hi! We’re a small candle company based in Lafayette, CO that was born from a love of travel and the belief that scent is one of the most powerful ways to relive a place. We’ve been to more than 30 countries, and we keep coming home wanting to hold on to a little of each. So we pour candles. Each one is named for a place or a tradition, and built around the scents that belong to it. Whether it's the salt air of a coastal town, the warmth of a market in autumn, the calm of a mountain morning, our candles awaken the senses and let people get swept away without leaving home.",
    "Each scent is developed and tested by hand, using long-lasting paraffin/soy wax blends designed to fill a room and hold their character from first light to last. We also create custom candle batches for special occasions and events, we'd love to help with your event.",
    "We are still working on our travel advice section where we will share some of our best experiences to help with your trip ideas. And, we would love to help you create your itinerary if it's a place we've been! Check out our travel advice page to submit a request.",
    "We’re just getting started, and we’re excited to share what we’ve made with the community we love.",
  ],
  buttons: [
    { label: "Shop the candles", href: "/#collection", style: "primary" },
    { label: "Ask about a trip", href: "/travel", style: "outline" },
  ] as { label: string; href: string; style: "primary" | "outline" }[],
};
