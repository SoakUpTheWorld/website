import type { Metadata } from "next";
import { batches } from "@/content/batches";
import { batchPhotos } from "@/content/images";
import { BatchForm } from "@/components/BatchForm";
import { Img } from "@/components/Img";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: batches.title };

export default function BatchesPage() {
  return (
    <div className="pb-8">
      <PageHead eyebrow={batches.eyebrow} title={batches.title} intro={batches.intro} />

      {/* Photos: one wide one on top, then a row of three. (Edit them in src/content/images.ts.) */}
      <section className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
        <div className="card col-span-3 overflow-hidden">
          <Img pic={batchPhotos.group} className="aspect-[11/5] w-full object-cover" />
        </div>
        {batchPhotos.singles.map((p) => (
          <div key={p.src} className="card overflow-hidden">
            <Img pic={p} className="aspect-[5/6] w-full object-cover" />
          </div>
        ))}
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <h2 className="font-display text-3xl">{batches.detailsTitle}</h2>
          <ul className="mt-5 space-y-3">
            {batches.details.map((d) => (
              <li key={d.bold} className="relative pl-6 text-sm">
                <span aria-hidden className="absolute left-0 top-2 h-0.5 w-3.5 bg-primary" />
                <b>{d.bold}</b> {d.text}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-md text-sm text-muted">{batches.detailsNote}</p>
        </div>
        <BatchForm />
      </section>
    </div>
  );
}
