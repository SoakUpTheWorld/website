"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  builderText,
  colorHex,
  containers,
  customPrice,
  getContainer,
  maxScents,
  scentFamilies,
  sizeLabels,
  type Size,
} from "@/content/options";
import { site } from "@/content/site";
import { useCart } from "@/context/CartContext";
import { money, newId } from "@/lib/format";
import { Vessel } from "./CandleArt";
import { AddedNote } from "./AddedNote";
import { ColorSwatches } from "./ColorSwatches";
import { QuantityStepper } from "./QuantityStepper";

const sizes: Size[] = ["8oz", "12oz"];
const choice = (active: boolean) =>
  `card p-4 text-left transition-colors ${active ? "!border-primary ring-1 ring-primary" : "hover:border-primary"}`;

export function CustomCandleBuilder() {
  const { add } = useCart();
  const router = useRouter();

  const [scents, setScents] = useState<string[]>([]);
  const [color, setColor] = useState("Natural / Uncolored");
  const [containerId, setContainerId] = useState(containers[0].id);
  const [size, setSize] = useState<Size>("12oz");
  const [note, setNote] = useState("");
  const [label, setLabel] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const container = getContainer(containerId)!;
  // If the chosen container doesn't come in this size, fall back to one it does.
  const effectiveSize: Size = container.sizes.includes(size) ? size : container.sizes[0];
  const unitPrice = customPrice(effectiveSize, containerId);
  const canAdd = scents.length > 0;

  function toggleScent(name: string) {
    setScents((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : prev.length >= maxScents ? prev : [...prev, name],
    );
  }

  function handleAdd(goToOrder: boolean) {
    if (!canAdd) return;
    add({
      kind: "custom",
      id: newId(),
      label: label.trim() || `Custom — ${scents.join(" / ")}`,
      scents,
      color,
      containerId,
      size: effectiveSize,
      note: note.trim(),
      quantity,
      unitPrice,
    });
    if (goToOrder) router.push("/order");
    else {
      setAdded(true);
      setTimeout(() => setAdded(false), 6000);
    }
  }

  return (
    <div className="grid gap-10 py-12 md:grid-cols-[1fr_20rem]">
      <div>
        <p className="eyebrow">{builderText.eyebrow}</p>
        <h1 className="mt-2 font-display text-4xl">{builderText.title}</h1>
        <p className="mt-3 max-w-xl text-muted">
          {builderText.intro} {site.fulfillmentNote}
        </p>
        <p className="mt-2 text-sm text-muted">
          {builderText.batchHint}{" "}
          <Link href="/batches" className="text-primary underline">{builderText.batchLink}</Link>.
        </p>

        <section className="mt-8">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-xl">1. Scents</h2>
            <span className="text-xs text-muted">{scents.length}/{maxScents} selected</span>
          </div>
          <div className="mt-3 space-y-4">
            {scentFamilies.map(({ family, scents: list }) => (
              <div key={family}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">{family}</p>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {list.map((s) => {
                    const on = scents.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        className="chip"
                        aria-pressed={on}
                        disabled={!on && scents.length >= maxScents}
                        onClick={() => toggleScent(s)}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-xl">2. Wax color</h2>
          <div className="mt-3"><ColorSwatches value={color} onChange={setColor} /></div>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-xl">3. Container</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {containers.map((c) => (
              <button key={c.id} type="button" onClick={() => setContainerId(c.id)} className={choice(c.id === containerId)}>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{c.name}</span>
                  {c.add > 0 && <span className="text-xs text-muted">+{money(c.add)}</span>}
                </div>
                <p className="mt-1 text-xs text-muted">{c.description}</p>
                <p className="mt-1 text-xs text-muted">{c.sizes.map((s) => sizeLabels[s].name).join(" / ")}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="font-display text-xl">4. Size</h2>
          <div className="mt-3 flex gap-3">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                disabled={!container.sizes.includes(s)}
                onClick={() => setSize(s)}
                className={`${choice(effectiveSize === s)} disabled:opacity-40`}
              >
                <span className="block font-semibold">{sizeLabels[s].name}</span>
                <span className="block text-xs text-muted">{sizeLabels[s].burn} burn</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 space-y-4">
          <label className="block">
            <span className="label">Label name (optional)</span>
            <input className="field" value={label} maxLength={40} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Amalfi 2024" />
          </label>
          <label className="block">
            <span className="label">Anything else we should know? (optional)</span>
            <textarea
              className="field"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Scent intensity, the trip it's for, a label image you want to send, event date…"
            />
          </label>
        </section>
      </div>

      <aside className="md:sticky md:top-28 md:self-start">
        <div className="card p-5">
          <div className="grid aspect-square place-items-center rounded-xl bg-inset">
            <Vessel hex={colorHex(color)} />
          </div>
          <dl className="mt-4 space-y-1.5 text-sm">
            {[
              ["Scents", scents.length ? scents.join(", ") : "—"],
              ["Color", color],
              ["Container", container.name],
              ["Size", sizeLabels[effectiveSize].name],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
            <span className="text-sm text-muted">Est. each</span>
            <span className="font-display text-xl">{money(unitPrice)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm font-semibold">Quantity</span>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </div>
          <button type="button" disabled={!canAdd} onClick={() => handleAdd(false)} className="btn-primary mt-4 w-full">
            Add to order — {money(unitPrice * quantity)}
          </button>
          <button type="button" disabled={!canAdd} onClick={() => handleAdd(true)} className="btn-outline mt-2 w-full">
            Add &amp; review order
          </button>
          {!canAdd && <p className="mt-2 text-center text-xs text-muted">Pick at least one scent to continue.</p>}
          {added && <p className="mt-2 text-center"><AddedNote /></p>}
        </div>
      </aside>
    </div>
  );
}
