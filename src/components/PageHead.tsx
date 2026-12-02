/* Title block at the top of a page. */
export function PageHead({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <section className="pb-4 pt-12 sm:pt-16">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
    </section>
  );
}
