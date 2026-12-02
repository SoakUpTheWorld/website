import type { Size } from "@/content/options";

/* One line in the customer's order. */
export type OrderItem =
  | {
      kind: "stock";
      id: string;
      slug: string;
      label: string;
      color: string;
      size: Size;
      scentNotes: string[];
      imageNote: string;
      quantity: number;
      unitPrice: number;
    }
  | {
      kind: "holiday";
      id: string;
      slug: string;
      label: string;
      color: string; // wax color name
      waxHex: string;
      size: Size;
      country: string;
      scentNotes: string[];
      quantity: number;
      unitPrice: number;
    }
  | {
      kind: "custom";
      id: string;
      label: string;
      scents: string[];
      color: string;
      containerId: string;
      size: Size;
      note: string;
      quantity: number;
      unitPrice: number;
    };

export type Fulfillment = { method: "pickup" } | { method: "delivery"; address: string };

export interface OrderPayload {
  customer: { name: string; email: string; phone: string };
  fulfillment: Fulfillment;
  items: OrderItem[];
  notes: string;
  total: number;
}

/* A message from the batch or travel form. */
export interface ContactPayload {
  type: "batch" | "travel";
  name: string;
  email: string;
  subject: string;
  fields: { label: string; value: string }[];
  /** Hidden spam trap — real visitors leave this empty. */
  company?: string;
}
