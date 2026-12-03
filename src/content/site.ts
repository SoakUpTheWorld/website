/*
  SITE-WIDE TEXT — business name, contact email, the menu, and the facts that
  show up on several pages (wax, burn times, pickup/delivery).
  Change a value here and it updates everywhere it's used.
*/
export const site = {
  name: "Soak Up the World",
  shortName: "SUTW",
  tagline: "Hand-poured candles inspired by the places worth slowing down for.",
  domain: "www.SoakUpTheWorld.com",

  // Where order and contact-form emails are sent (also set ORDER_EMAIL on your host).
  email: "soakuptheworld@yahoo.com",

  wax: "Paraffin / Soy blend",
  burnTime: { "8oz": "60+ hours", "12oz": "80+ hours" },
  fulfillmentNote: "Local pick-up and delivery from Lafayette, CO preferred | Inquiry for shipping prices.",

  // The top menu. Add, remove, or reorder items here.
  nav: [
    { label: "Our Collection", href: "/candles" },
    { label: "Seasonal", href: "/holiday" },
    { label: "Custom Batches", href: "/batches" },
    { label: "Travel Advice", href: "/travel" },
    { label: "About", href: "/about" },
  ],
};
