import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getHolidayCandle, holidayCandles } from "@/content/holiday";
import { HolidayCandleDetail } from "@/components/HolidayCandleDetail";

export function generateStaticParams() {
  return holidayCandles.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return { title: getHolidayCandle(params.slug)?.name ?? "Seasonal candle" };
}

export default function HolidayCandlePage({ params }: { params: { slug: string } }) {
  const candle = getHolidayCandle(params.slug);
  if (!candle) notFound();
  return <HolidayCandleDetail candle={candle} />;
}
