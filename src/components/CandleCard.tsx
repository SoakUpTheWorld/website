import Link from "next/link";
import { colorHex } from "@/content/options";
import type { StockCandle } from "@/content/candles";
import type { HolidayCandle } from "@/content/holiday";
import { HolidayArt, StockArt } from "./CandleArt";

const card = "card group flex flex-col overflow-hidden transition-colors hover:border-primary";

export function CandleCard({ candle }: { candle: StockCandle }) {
  return (
    <Link href={`/candles/${candle.slug}`} className={card}>
      <StockArt slug={candle.slug} hex={colorHex(candle.defaultColor)} />
      <div className="flex flex-1 flex-col gap-1 border-t border-line p-4">
        <h3 className="font-display text-xl">{candle.name}</h3>
        <p className="text-[11px] uppercase tracking-widest text-tealight">{candle.coordinates}</p>
        <p className="text-sm text-muted">{candle.scentNotes.join(" · ")}</p>
        <p className="mt-auto pt-3 text-sm font-semibold text-primary group-hover:underline">Customize &amp; add →</p>
      </div>
    </Link>
  );
}

export function HolidayCard({ candle }: { candle: HolidayCandle }) {
  return (
    <Link href={`/holidays/${candle.slug}`} className={card}>
      <HolidayArt slug={candle.slug} hex={candle.waxHex} />
      <div className="flex flex-1 flex-col gap-1 border-t border-line p-4">
        <h3 className="font-display text-xl">{candle.name}</h3>
        <p className="text-[11px] uppercase tracking-widest text-tealight">{candle.country} · 8 oz</p>
        <p className="text-sm text-muted">{candle.scentNotes.join(" · ")}</p>
        <p className="mt-auto pt-3 text-sm font-semibold text-primary group-hover:underline">Details &amp; add →</p>
      </div>
    </Link>
  );
}
