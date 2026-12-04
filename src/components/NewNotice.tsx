/*
  A small, friendly "we're new" note. The text lives in src/content (home.ts and travel.ts,
  under "newNotice"). To take it down once the site is built out, delete that block there
  (or set it to null) — the pages simply stop showing it.
*/
export function NewNotice({ label, text }: { label: string; text: string }) {
  return (
    <aside className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-2xl border border-primary/50 bg-surface px-4 py-3 text-sm">
      <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-on-primary">
        {label}
      </span>
      <span className="min-w-0 flex-1 basis-48 text-muted">{text}</span>
    </aside>
  );
}
