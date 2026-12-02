import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStockCandle, stockCandles } from "@/content/candles";
import { StockCandleCustomizer } from "@/components/StockCandleCustomizer";

export function generateStaticParams() {
  return stockCandles.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return { title: getStockCandle(params.slug)?.name ?? "Candle" };
}

export default function StockCandlePage({ params }: { params: { slug: string } }) {
  const candle = getStockCandle(params.slug);
  if (!candle) notFound();
  return <StockCandleCustomizer candle={candle} />;
}
