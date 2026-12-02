"use client";

export function QuantityStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const button = "px-3 py-1 text-lg leading-none text-muted hover:text-fg";
  return (
    <div className="inline-flex items-center rounded-full border border-line bg-inset">
      <button type="button" className={button} onClick={() => onChange(Math.max(1, value - 1))} aria-label="Decrease quantity">
        −
      </button>
      <span className="w-8 text-center text-sm tabular-nums">{value}</span>
      <button type="button" className={button} onClick={() => onChange(Math.min(99, value + 1))} aria-label="Increase quantity">
        +
      </button>
    </div>
  );
}
