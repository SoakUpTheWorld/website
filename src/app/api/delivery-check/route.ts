import { NextResponse } from "next/server";
import { checkDelivery, cleanAddress } from "@/lib/delivery";

export const runtime = "nodejs";

/* The order form calls this to tell the customer, right away, whether we deliver to their address. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const addr = cleanAddress(body as Record<string, string>);
  if (!addr) return NextResponse.json({ error: "Please fill in the street, city and state." }, { status: 400 });

  return NextResponse.json(await checkDelivery(addr));
}
