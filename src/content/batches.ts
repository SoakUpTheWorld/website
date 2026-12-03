import { site } from "./site";

/* CUSTOM BATCHES PAGE TEXT (photos are set in images.ts) */
export const batches = {
  eyebrow: "Showers · weddings · parties · gifts",
  title: "Custom batches",
  intro:
    "Planning something with a guest list? We pour candles in a batch with your name, your scents and your colors, so the favor feels like it belongs to the day.",

  detailsTitle: "Made for the occasion",
  details: [
    { bold: "Your label.", text: "A name, a message, a little artwork — like the elephant and balloon on Mia's." },
    { bold: "Your scents and colors.", text: "Match the theme, or give each guest a choice." },
    { bold: "Jars or tins.", text: "8 oz glass jars with lids, or 8 oz tins for something that goes in a bag." },
    {
      bold: "Local pick-up or delivery.",
      text: `Delivery is within ${site.delivery.radiusMiles} miles of ${site.delivery.from}. Tell us your date and we'll work back from it.`,
    },
  ],
  detailsNote:
    "Send the form with your quantity and date and we'll reply with a quote and the next steps — nothing is ordered until we confirm together.",

  form: {
    title: "Tell us about your event",
    submit: "Send event request",
    success: "Thank you! Your request is on its way — we'll reply by email soon.",
    occasions: ["Baby shower", "Wedding", "Bridal shower", "Bachelorette", "Birthday", "Corporate / client gifts", "Holiday gifts", "Something else"],
    containers: ["8 oz glass jar", "8 oz tin"],
    placeholders: {
      scents: "e.g. lavender and sea minerals, soft purples and cream",
      label: "e.g. “a little candle for a big blessing”, baby's name, a small elephant",
    },
  },
};
