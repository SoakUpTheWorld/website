import { stockPrice } from "@/content/candles";
import { holidayPrice, holidayTotal } from "@/content/holiday";
import { colorHex, getContainer } from "@/content/options";
import type { OrderItem } from "./types";

/** Wax color shown in the little swatch next to an order line. */
export function itemHex(item: OrderItem): string {
  return item.kind === "holiday" ? item.waxHex : colorHex(item.color);
}

export function itemKindLabel(item: OrderItem): string {
  if (item.kind === "stock") return "Stock candle";
  if (item.kind === "holiday") return "Seasonal candle";
  return "Custom candle";
}

/** One-line description used in the cart and in order emails. */
export function describeItem(item: OrderItem): string {
  if (item.kind === "stock") {
    return [`12oz`, item.color, item.scentNotes.join(" · "), item.imageNote && `Label image: ${item.imageNote}`]
      .filter(Boolean)
      .join(" — ");
  }
  if (item.kind === "holiday") {
    return [`8oz`, item.country, item.scentNotes.join(" · ")].filter(Boolean).join(" — ");
  }
  return [
    item.size,
    getContainer(item.containerId)?.name,
    item.color,
    item.scents.join(" · "),
    item.note && `Note: ${item.note}`,
  ]
    .filter(Boolean)
    .join(" — ");
}

/**
 * Two lines with the same key are the same candle, set up the same way —
 * adding it again raises the quantity instead of creating a second line.
 */
export function itemKey(item: OrderItem): string {
  if (item.kind === "stock") return ["stock", item.slug, item.label, item.color, item.size, item.imageNote].join("|");
  if (item.kind === "holiday") return ["holiday", item.slug, item.size].join("|");
  return ["custom", item.label, item.scents.join(","), item.color, item.containerId, item.size, item.note].join("|");
}

/*
  PRICING. Prices come from the content files (candles.ts, holiday.ts, options.ts),
  so a price change there also updates carts people saved earlier.
*/

/** Price of one candle. Custom candles carry the price worked out by the builder. */
export function unitPriceOf(item: OrderItem): number {
  if (item.kind === "stock") return stockPrice;
  if (item.kind === "holiday") return holidayPrice;
  return item.unitPrice;
}

/** How much the seasonal multi-buy deal (e.g. 2 for $25) takes off — it mixes and matches across all seasonal candles. */
export function seasonalDiscount(items: OrderItem[]): number {
  const n = items.reduce((sum, i) => (i.kind === "holiday" ? sum + i.quantity : sum), 0);
  return n * holidayPrice - holidayTotal(n);
}

/** Total number of seasonal candles in the order. */
export function seasonalCount(items: OrderItem[]): number {
  return items.reduce((sum, i) => (i.kind === "holiday" ? sum + i.quantity : sum), 0);
}

/** The order total with the seasonal deal applied. */
export function orderTotal(items: OrderItem[]): number {
  return items.reduce((sum, i) => sum + unitPriceOf(i) * i.quantity, 0) - seasonalDiscount(items);
}
