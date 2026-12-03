/*
  SITE-WIDE TEXT — business name, the menu, and the facts that
  show up on several pages (wax, burn times, pickup/delivery).
  Change a value here and it updates everywhere it's used.

  Note: your email address is deliberately NOT listed anywhere on the site.
  Visitors reach you through the forms; the messages are delivered to the address
  set in ORDER_EMAIL (see README.md → "Email setup").
*/
// Local delivery: we deliver within this many miles (straight-line) of the point below.
// The order form checks the customer's address against it. lat/lng is the center of Lafayette, CO.
const delivery = {
  radiusMiles: 15,
  from: "Lafayette, CO",
  lat: 39.9936,
  lng: -105.0897,
};

export const site = {
  name: "Soak Up the World",
  shortName: "SUTW",
  tagline: "The World, By Candlelight",
  // Shown in Google results and when the site is shared (the "meta description").
  metaDescription:
    "Hand-poured, travel-inspired candles from Lafayette, CO. Revisit the places you love or discover the ones you can't get to.",
  domain: "www.SoakUpTheWorld.com",

  wax: "Paraffin / Soy blend",
  burnTime: { "8oz": "60+ hours", "12oz": "80+ hours" },
  delivery,
  fulfillmentNote: `Local pick-up, or delivery within ${delivery.radiusMiles} miles of ${delivery.from} | Inquire for shipping prices.`,

  // Switch parts of the site on or off. Set to true to bring "Build your own" back
  // (the page, the links to it, and the "made to order" section all return).
  features: {
    customBuilder: false,
  },

  // The top menu. Add, remove, or reorder items here.
  // An href like "/#collection" jumps to that section of the home page.
  nav: [
    { label: "Our Collection", href: "/#collection" },
    { label: "Seasonal", href: "/#seasonal" },
    { label: "Custom Batches", href: "/batches" },
    { label: "Travel Advice", href: "/travel" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};
