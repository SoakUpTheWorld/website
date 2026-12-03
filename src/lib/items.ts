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
