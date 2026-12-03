import type { Metadata } from "next";
import Link from "next/link";
import { collectionPage, stockCandles } from "@/content/candles";
import { CandleCard } from "@/components/CandleCard";
import { PageHead } from "@/components/PageHead";
import { site } from "@/content/site";

export const metadata: Metadata = { title: collectionPage.title };

export default function CandlesPage() {
  return (
    <div className="pb-8">
      <PageHead title={collectionPage.title} intro={`${collectionPage.intro} ${site.fulfillmentNote}`} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stockCandles.map((c) => <CandleCard key={c.slug} candle={c} />)}
      </div>
      {site.features.customBuilder && (
        <div className="mt-10 rounded-2xl border border-dashed border-primary bg-surface p-6">
          <h2 className="font-display text-xl">{collectionPage.customBox.title}</h2>
          <p className="mt-2 max-w-xl text-sm text-muted">{collectionPage.customBox.text}</p>
          <Link href="/candles/custom" className="btn-primary mt-4">{collectionPage.customBox.cta}</Link>
        </div>
      )}
    </div>
  );
}
