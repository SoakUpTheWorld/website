import { NextResponse } from "next/server";
import { stockPrice } from "@/content/candles";
import { holidayDeal, holidayPrice } from "@/content/holiday";
import { customPrice } from "@/content/options";
import { describeItem, seasonalDiscount } from "@/lib/items";
import { checkDelivery, cleanAddress } from "@/lib/delivery";
import { notify } from "@/lib/email";
import { site } from "@/content/site";
import { money } from "@/lib/format";
import type { OrderItem, OrderPayload } from "@/lib/types";

export const runtime = "nodejs";

/** Prices come from the content files, never from the browser. */
function priceFor(item: OrderItem): number {
  if (item.kind === "stock") return stockPrice;
  if (item.kind === "holiday") return holidayPrice;
  return customPrice(item.size, item.containerId);
}

function validate(p: OrderPayload): string | null {
  if (!p?.customer?.name?.trim()) return "Name is required.";
  if (!p.customer.email?.includes("@")) return "A valid email is required.";
  if (!Array.isArray(p.items) || p.items.length === 0) return "Your order has no items.";
  if (p.items.length > 50) return "That's a lot of candles — please email us.";
  if (p.items.some((i) => !Number.isFinite(i.quantity) || i.quantity < 1 || i.quantity > 100))
    return "Invalid quantity on an item.";
  if (!["pickup", "delivery"].includes(p.fulfillment?.method)) return "Choose pickup or delivery.";
  if (p.fulfillment.method === "delivery" && !cleanAddress(p.fulfillment))
    return "Please fill in the delivery street, city and state.";
  return null;
}

export async function POST(request: Request) {
  let payload: OrderPayload;
  try {
    payload = (await request.json()) as OrderPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const problem = validate(payload);
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });

  // Delivery: re-check the distance here, because the browser's answer can't be trusted.
  let deliveryLine = "";
  if (payload.fulfillment.method === "delivery") {
    const addr = cleanAddress(payload.fulfillment)!;
    const { radiusMiles, from } = site.delivery;
    const check = await checkDelivery(addr);
    if (check.status === "outside") {
      return NextResponse.json(
        { error: `That address is ${check.miles} miles from ${from}. We deliver within ${radiusMiles} miles — please choose pickup, or contact us.` },
        { status: 400 },
      );
    }
    if (check.status === "not_found") {
      return NextResponse.json(
        { error: "We couldn't find that address. Please check the street, city and ZIP code." },
        { status: 400 },
      );
    }
    const entered = `${addr.street}, ${addr.city}, ${addr.state} ${addr.zip}`.trim();
    deliveryLine =
      check.status === "ok"
        ? `  ${entered}\n  Verified: ${check.miles} miles from ${from} (within our ${radiusMiles}-mile radius)`
        : `  ${entered}\n  !! COULD NOT VERIFY THE DISTANCE (the address lookup was down) — please check it is within ${radiusMiles} miles of ${from} before confirming.`;
  }

  const discount = seasonalDiscount(payload.items);
  const total = payload.items.reduce((sum, i) => sum + priceFor(i) * i.quantity, 0) - discount;
  const { customer, fulfillment, items, notes } = payload;

  const text = [
    `New candle order — ${customer.name}`,
    "",
    `Name:  ${customer.name}`,
    `Email: ${customer.email}`,
    `Phone: ${customer.phone || "—"}`,
    "",
    fulfillment.method === "pickup" ? "Fulfillment: LOCAL PICKUP" : `Fulfillment: LOCAL DELIVERY\n${deliveryLine}`,
    "",
    "Items:",
    ...items.map((i) => `• ${i.quantity}× ${i.label} (${i.kind}) — ${money(priceFor(i) * i.quantity)}\n    ${describeItem(i)}`),
    "",
    ...(discount > 0 ? [`Seasonal deal (${holidayDeal.quantity} for ${money(holidayDeal.price)}): -${money(discount)}`] : []),
    `Estimated total: ${money(total)}`,
    notes ? `\nOrder notes:\n  ${notes}` : "",
    "",
    "Reply to this email to reach the customer and confirm the total and pickup/delivery.",
  ].join("\n");

  const result = await notify({
    subject: `New candle order — ${customer.name} (${money(total)})`,
    text,
    replyTo: customer.email,
    kind: "order",
  });
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ ok: true });
}
