import { site } from "@/content/site";

/*
  Delivery-radius check (server only).

  We look the customer's address up with the US Census Bureau's free geocoder
  (no account or key needed, US addresses only), then measure the straight-line distance
  to Lafayette, CO. The radius and the starting point are set in src/content/site.ts.
*/

export type DeliveryAddress = { street: string; city: string; state: string; zip: string };

export type DeliveryCheck =
  | { status: "ok"; miles: number; matched: string } // inside the radius
  | { status: "outside"; miles: number; matched: string } // too far
  | { status: "not_found" } // the geocoder doesn't know that address
  | { status: "unavailable" }; // the geocoder is down or timed out

const CENSUS_URL = "https://geocoding.geo.census.gov/geocoder/locations/address";

/** Straight-line distance between two lat/lng points, in miles. */
function haversineMiles(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(a));
}

export async function checkDelivery(addr: DeliveryAddress): Promise<DeliveryCheck> {
  const params = new URLSearchParams({
    street: addr.street,
    city: addr.city,
    state: addr.state,
    zip: addr.zip,
    benchmark: "Public_AR_Current",
    format: "json",
  });

  try {
    const res = await fetch(`${CENSUS_URL}?${params}`, { signal: AbortSignal.timeout(8000), cache: "no-store" });
    if (!res.ok) return { status: "unavailable" };
    const data = (await res.json()) as {
      result?: { addressMatches?: { matchedAddress: string; coordinates: { x: number; y: number } }[] };
    };
    const match = data.result?.addressMatches?.[0];
    if (!match) return { status: "not_found" };

    const { lat, lng, radiusMiles } = site.delivery;
    const miles = haversineMiles(lat, lng, match.coordinates.y, match.coordinates.x);
    const rounded = Math.round(miles * 10) / 10;
    return { status: miles <= radiusMiles ? "ok" : "outside", miles: rounded, matched: match.matchedAddress };
  } catch {
    return { status: "unavailable" };
  }
}

/** Trim and length-limit the address fields. Returns null if the street, city or state is missing. */
export function cleanAddress(raw: Partial<DeliveryAddress> | undefined): DeliveryAddress | null {
  const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
  const addr = { street: clip(raw?.street, 120), city: clip(raw?.city, 80), state: clip(raw?.state, 2), zip: clip(raw?.zip, 10) };
  if (!addr.street || !addr.city || !addr.state) return null;
  return addr;
}
