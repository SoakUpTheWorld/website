/*
  CUSTOM CANDLE OPTIONS — the scents, wax colors, containers, sizes and prices
  offered on the "Build your own" page.

  PRICES BELOW ARE PLACEHOLDERS — confirm before launch.
  Price = base price for the size + the container's extra charge ("add").
*/
export type Size = "8oz" | "12oz";

export const basePrice: Record<Size, number> = { "8oz": 16, "12oz": 20 };

export const sizeLabels: Record<Size, { name: string; burn: string }> = {
  "8oz": { name: "8 oz", burn: "60+ hours" },
  "12oz": { name: "12 oz", burn: "80+ hours" },
};

export const maxScents = 3;

/* Wax colors. "hex" is just for the on-screen swatch. */
export const waxColors = [
  { name: "Natural / Uncolored", hex: "#efe4cf" },
  { name: "Cream", hex: "#e7d9bd" },
  { name: "Sand", hex: "#d8c4a0" },
  { name: "Golden Yellow", hex: "#e0a92e" },
  { name: "Golden Brown", hex: "#a9743b" },
  { name: "Terracotta", hex: "#c06a4a" },
  { name: "Rust", hex: "#a5462b" },
  { name: "Green", hex: "#3f6f4f" },
  { name: "Sage", hex: "#9caf88" },
  { name: "Deep Green", hex: "#274733" },
  { name: "Ocean Teal", hex: "#2f6d6a" },
  { name: "Dusty Blue", hex: "#6d8ea8" },
  { name: "Plum", hex: "#6b4a63" },
  { name: "Charcoal", hex: "#3a3a3a" },
];

/* Scents, grouped by family. Add or remove names freely. */
export const scentFamilies: { family: string; scents: string[] }[] = [
  { family: "Earthy", scents: ["Moss", "Oakmoss"] },
  { family: "Woodsy", scents: ["Fraser Fir", "Cedarwood", "Teakwood", "Sandalwood", "Palo Santo", "Beachwood"] },
  { family: "Fresh", scents: ["Sea", "Ocean Air", "Rain", "Eucalyptus"] },
  { family: "Herbal", scents: ["Rosemary", "Lavender"] },
  { family: "Citrus", scents: ["Bergamot", "Citrus Grove"] },
  { family: "Fruity", scents: ["Passionfruit", "Pineapple", "Fig"] },
  { family: "Warm & sweet", scents: ["Coconut", "Vanilla", "Amber", "Tobacco Leaf", "Leather", "Whiskey", "Espresso"] },
  { family: "Smoky & floral", scents: ["Fire", "Jasmine"] },
];

/* Containers. "add" is the extra charge on top of the size's base price. */
export const containers: {
  id: string;
  name: string;
  description: string;
  sizes: Size[];
  add: number;
}[] = [
  { id: "glass-tumbler", name: "Classic Glass Tumbler", description: "Clear straight-sided glass.", sizes: ["8oz", "12oz"], add: 0 },
  { id: "amber-jar", name: "Amber Apothecary Jar", description: "Warm amber glass, matte lid.", sizes: ["8oz", "12oz"], add: 2 },
  { id: "ceramic-vessel", name: "Matte Ceramic Vessel", description: "Stoneware you keep after.", sizes: ["8oz", "12oz"], add: 4 },
  { id: "travel-tin", name: "Travel Tin", description: "Screw-top, goes in the bag.", sizes: ["8oz"], add: 0 },
];

export const builderText = {
  eyebrow: "Custom candle",
  title: "Build your own",
  intro:
    "Pick up to 3 scents, a wax color, a container, and a size. Prices are estimates — we confirm everything by email before pouring.",
  batchHint: "Ordering for an event?",
  batchLink: "Try custom batches",
};

/* ---- helpers (no need to edit below) ---- */
export const getContainer = (id: string) => containers.find((c) => c.id === id);
export const colorHex = (name: string) => waxColors.find((c) => c.name === name)?.hex ?? "#e0d3b6";
export const customPrice = (size: Size, containerId: string) =>
  basePrice[size] + (getContainer(containerId)?.add ?? 0);
