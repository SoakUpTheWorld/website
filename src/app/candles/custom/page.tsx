import type { Metadata } from "next";
import { CustomCandleBuilder } from "@/components/CustomCandleBuilder";

export const metadata: Metadata = {
  title: "Build a custom candle",
  description: "Choose your scents, color, container, and size.",
};

export default function CustomCandlePage() {
  return <CustomCandleBuilder />;
}
