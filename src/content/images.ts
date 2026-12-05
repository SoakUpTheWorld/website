/*
  IMAGES — every picture on the site is listed here.

  HOW TO CHANGE A PICTURE
    1. Put the new file in the  public/images/  folder.
    2. Change the file name in "src" below (keep the leading /images/).
    3. Update the "alt" text — a short description for screen readers.

  PRODUCT PHOTOS
    Each candle has a photo slot below. While a slot is  null  the site draws a
    placeholder candle. Replace  null  with  { src: "/images/your-file.jpg", alt: "..." }
    and the real photo appears on the cards and detail pages automatically.
*/

export type Picture = { src: string; alt: string };

/* ----- Logo: null = the simple compass mark. Set { src, alt } to use your own logo. ----- */
export const logo: Picture | null = {
  src: "/images/LOGO-AVATAR.svg",
  alt: "Soak Up the World logo",
};

/* ----- Custom batches page (the Mia Bella baby shower candles) ----- */
export const batchPhotos = {
  // The wide photo across the top of the page (also used on the home page).
  group: {
    src: "/images/mia-2.jpg",
    alt: "Three Mia Bella candles in jars, purple, lavender and cream, next to a rose-gold unscented tin",
  } as Picture,
  // The photos in the row underneath (they're cropped slightly taller than wide). Add or remove photos here.
  singles: [
    {
      src: "/images/mia-1.jpg",
      alt: "A purple Mia Bella candle in a glass jar with a silver lid and a white label showing an elephant holding a heart balloon",
    },
    {
      src: "/images/mia-lavender.jpg",
      alt: "A lavender Mia Bella candle in a glass jar with a label reading Lavender Driftwood",
    },
    {
      src: "/images/mia-white.jpg",
      alt: "A cream Mia Bella candle in a glass jar with a label reading Vanilla and Snickerdoodle",
    },
  ] as Picture[],
};

/* ----- About page photo ----- */
export const aboutPhoto: Picture = {
  src: "/images/about-us.jpg",
  alt: "The two of us smiling on a boat deck, with a fjord and steep green mountains behind us",
};

/* ----- Holidays Around the World: candle LABELS (the printed label artwork), by candle slug ----- */
export const holidayLabels: Record<string, Picture> = {
  bratapfel: { src: "/images/label-bratapfel.png", alt: "Bratapfel at the Market label: Apple, Maple, Walnut, Fire" },
  "first-snowfall": { src: "/images/label-first-snowfall.png", alt: "First Snowfall label: Amber, Oakmoss, Nordic Night" },
  "viennese-cookie": { src: "/images/label-viennese-cookie.png", alt: "Viennese Cookie label: Vanilla, Snickerdoodle" },
  "the-first-tree": { src: "/images/label-first-tree.png", alt: "The First Tree label: Fraser Fir, Alpine Balsam" },
};

/* ----- Product PHOTOS (null = placeholder drawing) ----- */
export const holidayPhotos: Record<string, Picture | null> = {
  bratapfel: {
    src: "/images/photo-bratapfel.jpg",
    alt: "Bratapfel at the Market: a red 8 oz glass jar candle with a gold lid and a white label with a red apple",
  },
  "first-snowfall": {
    src: "/images/photo-first-snowfall.jpg",
    alt: "First Snowfall: a blue 8 oz glass jar candle with a white lid and a white label with a blue snowflake",
  },
  "viennese-cookie": {
    src: "/images/photo-viennese-cookie.jpg",
    alt: "Viennese Cookie: a cream 8 oz glass jar candle with a dark lid and a white label with a crescent cookie",
  },
  "the-first-tree": {
    src: "/images/photo-first-tree.jpg",
    alt: "The First Tree: a dark green 8 oz glass jar candle with a silver lid and a white label with a fir tree",
  },
};

export const stockPhotos: Record<string, Picture | null> = {
  "dingle-peninsula": null,
  "costa-rica": null,
  skye: null,
  "depot-bay": null,
};
