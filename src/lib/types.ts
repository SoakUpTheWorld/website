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

export type Fulfillment =
  | { method: "pickup" }
  | { method: "delivery"; street: string; city: string; state: string; zip: string };

export interface OrderPayload {
  customer: { name: string; email: string; phone: string };
  fulfillment: Fulfillment;
  items: OrderItem[];
  notes: string;
  total: number;
}

/* A message from the Custom batches, Travel advice or Contact form. */
export interface ContactPayload {
  type: "batch" | "travel" | "contact";
  name: string;
  email: string;
  subject: string;
  fields: { label: string; value: string }[];
  /** Hidden spam trap — real visitors leave this empty. */
  company?: string;
}
