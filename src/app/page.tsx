import Link from "next/link";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { stockCandles } from "@/content/candles";
import { holidayCandles } from "@/content/holiday";
import { batchPhotos } from "@/content/images";
import { CandleCard, HolidayCard } from "@/components/CandleCard";
import { Img } from "@/components/Img";

const teaser = "card group flex flex-col overflow-hidden transition-colors hover:border-primary";

export default function HomePage() {
  const { hero, collection, seasonal, custom, more, story } = home;

  return (
    <div className="pb-8">
      {/* Hero */}
      <section className="py-14 sm:py-20">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight sm:text-6xl">{hero.headline}</h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{hero.lede}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {hero.ctas.map((cta, i) => (
            <Link key={cta.label} href={cta.href} className={i === 0 ? "btn-primary" : "btn-outline"}>
              {cta.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Row 1: the collection */}
      <section id="collection" className="scroll-mt-28 py-8">
        <h2 className="font-display text-3xl">{collection.title}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stockCandles.map((c) => <CandleCard key={c.slug} candle={c} />)}
        </div>
        <p className="mt-4 text-sm text-muted">{collection.hint}</p>
      </section>

      {/* Row 2: seasonal */}
      <section id="seasonal" className="scroll-mt-28 py-8">
        <h2 className="font-display text-3xl">{seasonal.title}</h2>
        <p className="mt-3 max-w-2xl text-muted">{seasonal.text}</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {holidayCandles.map((c) => <HolidayCard key={c.slug} candle={c} />)}
        </div>
      </section>

      {/* Build your own (hidden unless site.features.customBuilder is true) */}
      {site.features.customBuilder && (
        <section className="mt-10 rounded-3xl border border-line bg-surface p-8 sm:p-12">
          <p className="eyebrow">{custom.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl">{custom.title}</h2>
          <p className="mt-3 max-w-2xl text-muted">{custom.body}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {custom.steps.map((s) => (
              <div key={s.title} className="rounded-xl bg-inset p-4">
                <p className="font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <Link href={custom.cta.href} className="btn-primary mt-6">{custom.cta.label}</Link>
        </section>
      )}

      {/* More from SOTW */}
      <section className="py-14">
        <h2 className="font-display text-3xl">{more.title}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Link href="/batches" className={teaser}>
            <Img pic={batchPhotos.group} className="aspect-[16/9] w-full object-cover" />
            <div className="flex flex-1 flex-col gap-1.5 border-t border-line p-5">
              <p className="eyebrow">{more.batches.eyebrow}</p>
              <h3 className="font-display text-xl">{more.batches.title}</h3>
              <p className="text-sm text-muted">{more.batches.text}</p>
              <p className="mt-auto pt-3 text-sm font-semibold text-primary">{more.batches.cta}</p>
            </div>
          </Link>

          <Link href="/travel" className={teaser}>
            <div className="grid aspect-[16/9] place-content-center bg-inset px-6">
              <p className="font-display text-6xl leading-none text-primary">{more.travel.stat}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-tealight">{more.travel.statLabel}</p>
            </div>
            <div className="flex flex-1 flex-col gap-1.5 border-t border-line p-5">
              <p className="eyebrow">{more.travel.eyebrow}</p>
              <h3 className="font-display text-xl">{more.travel.title}</h3>
              <p className="text-sm text-muted">{more.travel.text}</p>
              <p className="mt-auto pt-3 text-sm font-semibold text-primary">{more.travel.cta}</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Story */}
      <section>
        <p className="eyebrow">{story.eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl">{story.title}</h2>
        <p className="mt-4 max-w-prose text-muted">{story.text}</p>
        <Link href={story.cta.href} className="btn-outline mt-6">{story.cta.label}</Link>
      </section>
    </div>
  );
}
