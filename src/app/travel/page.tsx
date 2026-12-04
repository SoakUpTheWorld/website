import type { Metadata } from "next";
import { travel } from "@/content/travel";
import { NewNotice } from "@/components/NewNotice";
import { PageHead } from "@/components/PageHead";
import { TravelForm } from "@/components/TravelForm";
import { TravelMap } from "@/components/TravelMap";

export const metadata: Metadata = { title: travel.title };

export default function TravelPage() {
  return (
    <div className="pb-8">
      <PageHead eyebrow={travel.eyebrow} title={travel.title} intro={travel.intro} />
      {travel.newNotice && (
        <div className="mt-2 max-w-2xl">
          <NewNotice {...travel.newNotice} />
        </div>
      )}

      <section className="mt-12">
        <h2 className="font-display text-3xl">{travel.placesTitle}</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">{travel.placesText}</p>
        <div className="mt-6">
          <TravelMap />
        </div>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <h2 className="font-display text-3xl">{travel.offersTitle}</h2>
          <ul className="mt-5 space-y-3">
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
