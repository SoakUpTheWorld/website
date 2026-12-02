import type { Metadata } from "next";
import { OrderPageClient } from "@/components/OrderPageClient";

export const metadata: Metadata = {
  title: "Your order",
  description: "Review your candles and send your order request.",
};

export default function OrderPage() {
  return <OrderPageClient />;
}
