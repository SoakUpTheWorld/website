import type { Metadata } from "next";
import { holidayCandles, holidayPage } from "@/content/holiday";
import { HolidayCard } from "@/components/CandleCard";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: holidayPage.title };

export default function HolidayPage() {
  return (
    <div className="pb-8">
      <PageHead eyebrow={holidayPage.eyebrow} title={holidayPage.title} intro={holidayPage.intro} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {holidayCandles.map((c) => <HolidayCard key={c.slug} candle={c} />)}
      </div>
      <p className="mt-4 text-sm text-muted">{holidayPage.note}</p>
    </div>
  );
}
