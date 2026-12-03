import type { Metadata } from "next";
import Link from "next/link";
import { about } from "@/content/about";
import { aboutPhoto } from "@/content/images";
import { Img } from "@/components/Img";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="pb-8">
      <PageHead eyebrow={about.eyebrow} title={about.title} />
      <section className="mt-8 grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-start">
        <div className="max-w-prose space-y-4 text-muted">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <div className="flex flex-wrap gap-3 pt-4">
            {about.buttons.map((b) => (
              <Link key={b.href} href={b.href} className={b.style === "primary" ? "btn-primary" : "btn-outline"}>
                {b.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="card overflow-hidden md:sticky md:top-28">
          <Img pic={aboutPhoto} className="w-full" />
        </div>
      </section>
    </div>
  );
}
