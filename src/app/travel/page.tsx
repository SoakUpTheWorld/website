import type { Metadata } from "next";
import { travel } from "@/content/travel";
import { PageHead } from "@/components/PageHead";
import { TravelForm } from "@/components/TravelForm";

export const metadata: Metadata = { title: travel.title };

export default function TravelPage() {
  return (
    <div className="pb-8">
      <PageHead eyebrow={travel.eyebrow} title={travel.title} intro={travel.intro} />

      <section className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <h2 className="font-display text-3xl">{travel.placesTitle}</h2>
          <p className="mt-3 max-w-md text-sm text-muted">{travel.placesText}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {travel.destinations.map((d) => (
              <span key={d} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">{d}</span>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">{travel.placesNote}</p>
          <ul className="mt-8 space-y-3">
            {travel.offers.map((o) => (
              <li key={o} className="relative pl-6 text-sm">
                <span aria-hidden className="absolute left-0 top-2 h-0.5 w-3.5 bg-primary" />
                {o}
              </li>
            ))}
          </ul>
        </div>
        <TravelForm />
      </section>
    </div>
  );
}
