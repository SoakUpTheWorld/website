/* A tidy label / value list (used on Home and About). */
export function FactList({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl className="border-t border-line">
      {facts.map((f) => (
        <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
          <dt className="text-xs uppercase tracking-widest text-muted">{f.label}</dt>
          <dd className="text-right text-sm">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
