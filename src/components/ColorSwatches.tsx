"use client";

import { waxColors } from "@/content/options";

export function ColorSwatches({ value, onChange }: { value: string; onChange: (name: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {waxColors.map((c) => (
        <button
          key={c.name}
          type="button"
          aria-pressed={c.name === value}
          onClick={() => onChange(c.name)}
          className="chip gap-2 !pl-1.5"
        >
          <span className="h-4 w-4 rounded-full border border-white/30" style={{ backgroundColor: c.hex }} />
          {c.name}
        </button>
      ))}
    </div>
  );
}
