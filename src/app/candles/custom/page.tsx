import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomCandleBuilder } from "@/components/CustomCandleBuilder";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Build a custom candle",
  description: "Choose your scents, color, container, and size.",
};

export default function CustomCandlePage() {
  // Hidden for now — turn it back on with  features.customBuilder  in src/content/site.ts
  if (!site.features.customBuilder) notFound();
  return <CustomCandleBuilder />;
}
