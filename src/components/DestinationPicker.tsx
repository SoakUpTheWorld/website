"use client";

import { useState } from "react";

/*
  Type-to-search destination box. Pick places from `options`, or type a new one
  and choose "Ask about…" to request somewhere that isn't on the list yet.
*/
export function DestinationPicker({
  options,
  value,
  onChange,
  placeholder,
}: {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const q = query.trim();
  const matches = options.filter((o) => !value.includes(o) && (!q || o.toLowerCase().includes(q.toLowerCase())));
  const canAskNew =
    q !== "" &&
    !options.some((o) => o.toLowerCase() === q.toLowerCase()) &&
    !value.some((v) => v.toLowerCase() === q.toLowerCase());
  const choices = [...matches.map((m) => ({ text: m, isNew: false })), ...(canAskNew ? [{ text: q, isNew: true }] : [])];

  function pick(i: number) {
    const choice = choices[i];
    if (!choice) return;
    onChange([...value, choice.text]);
    setQuery("");
    setActive(-1);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(choices.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter" && open && choices.length) {
      e.preventDefault();
      pick(active >= 0 ? active : 0);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div>
      <div className="relative" onBlur={() => setTimeout(() => setOpen(false), 120)}>
        <input
          className="field"
          role="combobox"
          aria-expanded={open}
          aria-controls="destination-list"
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={placeholder}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
        />
        {open && (
          <ul
            id="destination-list"
            role="listbox"
            className="absolute left-0 right-0 top-full z-10 mt-1 max-h-60 overflow-y-auto rounded-lg border border-line bg-surface p-1 shadow-lg"
          >
            {choices.length === 0 && <li className="px-3 py-2 text-sm text-muted">Every place on our list is already added.</li>}
            {choices.map((c, i) => (
              <li
                key={c.text + c.isNew}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(i);
                }}
                className={`cursor-pointer rounded-md px-3 py-2 text-sm ${i === active ? "bg-inset" : "hover:bg-inset"}`}
              >
                {c.isNew ? `Ask about “${c.text}”` : c.text}
                {c.isNew && <span className="block text-xs text-muted">Not on our list yet — we may still be able to help</span>}
              </li>
            ))}
          </ul>
        )}
      </div>

      {value.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {value.map((d) => (
            <span key={d} className="chip gap-2 !border-primary !bg-primary !pr-2 !text-on-primary">
              {d}
              <button
                type="button"
                aria-label={`Remove ${d}`}
                onClick={() => onChange(value.filter((x) => x !== d))}
                className="text-base leading-none"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
