/*
  SITE-WIDE TEXT — business name, contact email, the menu, and the facts that
  show up on several pages (wax, burn times, pickup/delivery).
  Change a value here and it updates everywhere it's used.
*/
export const site = {
  name: "Soak Up the World",
  shortName: "SOTW",
  tagline: "Hand-poured candles inspired by the places worth slowing down for.",
  domain: "www.SoakUpTheWorld.com",

  // Where order and contact-form emails are sent (also set ORDER_EMAIL on your host).
  email: "soakuptheworld@yahoo.com",

  wax: "Paraffin / soy blend",
  burnTime: { "8oz": "60+ hours", "12oz": "80+ hours" },
  fulfillmentNote: "Local pick-up and delivery only — no shipping.",
  footerNote: "Travel more, slowly.",

  // The top menu. Add, remove, or reorder items here.
  nav: [
    { label: "Candles", href: "/candles" },
    { label: "Holiday", href: "/holiday" },
    { label: "Custom batches", href: "/batches" },
    { label: "Travel advice", href: "/travel" },
    { label: "About", href: "/about" },
  ],
};
