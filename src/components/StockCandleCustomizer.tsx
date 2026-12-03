"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { stockPrice, type StockCandle } from "@/content/candles";
import { colorHex } from "@/content/options";
import { site } from "@/content/site";
import { useCart } from "@/context/CartContext";
import { money, newId } from "@/lib/format";
import { StockArt } from "./CandleArt";
import { AddedNote } from "./AddedNote";
import { ColorSwatches } from "./ColorSwatches";
import { QuantityStepper } from "./QuantityStepper";

export function StockCandleCustomizer({ candle }: { candle: StockCandle }) {
  const { add } = useCart();
  const router = useRouter();

  const [label, setLabel] = useState(candle.name);
  const [color, setColor] = useState(candle.defaultColor);
  const [imageNote, setImageNote] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd(goToOrder: boolean) {
    add({
      kind: "stock",
      id: newId(),
      slug: candle.slug,
      label: label.trim() || candle.name,
      color,
      size: "12oz",
      scentNotes: candle.scentNotes,
      imageNote: imageNote.trim(),
      quantity,
      unitPrice: stockPrice,
    });
    if (goToOrder) router.push("/order");
    else {
      setAdded(true);
      setTimeout(() => setAdded(false), 6000);
    }
  }

  return (
    <div className="grid gap-10 py-12 md:grid-cols-2">
      <div className="md:sticky md:top-28 md:self-start">
        <div className="card max-w-sm overflow-hidden">
          <StockArt slug={candle.slug} hex={colorHex(color)} />
        </div>
        <div className="mt-4 space-y-1 text-sm text-muted">
          <p><span className="font-semibold text-fg">Destination:</span> {candle.place}</p>
          <p><span className="font-semibold text-fg">Scent:</span> {candle.scentNotes.join(" · ")}</p>
          <p><span className="font-semibold text-fg">Size:</span> 12 oz · {site.burnTime["12oz"]} burn time</p>
          <p><span className="font-semibold text-fg">Wax:</span> {site.wax}</p>
        </div>
      </div>

      <div>
        <p className="eyebrow">Stock candle · {money(stockPrice)}</p>
        <h1 className="mt-2 font-display text-4xl">{candle.name}</h1>
        <p className="mt-3 text-muted">{candle.blurb}</p>

        <div className="mt-8 space-y-6">
          <label className="block">
            <span className="label">Label name</span>
            <span className="hint block">Keep it as “{candle.name}” or make it a gift — a name, a date, an inside joke.</span>
            <input className="field" value={label} maxLength={40} onChange={(e) => setLabel(e.target.value)} />
          </label>

          <div>
            <span className="label">Wax color</span>
            <ColorSwatches value={color} onChange={setColor} />
          </div>

          <label className="block">
            <span className="label">Label image (optional)</span>
            <span className="hint block">
              Want your own artwork or photo on the label? Describe it and we&apos;ll email you to collect the file.
            </span>
            <textarea
              className="field"
              rows={2}
              value={imageNote}
              onChange={(e) => setImageNote(e.target.value)}
              placeholder="e.g. our engagement photo from the Dingle cliffs"
            />
          </label>

          <div className="flex items-center gap-4">
            <span className="label !mb-0">Quantity</span>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" onClick={() => handleAdd(false)}>
            Add to order — {money(stockPrice * quantity)}
          </button>
          <button type="button" className="btn-outline" onClick={() => handleAdd(true)}>
            Add &amp; review order
          </button>
          {added && <AddedNote />}
        </div>
        <p className="mt-3 text-xs text-muted">
          Nothing is charged online. We confirm your order, total, and pickup or delivery by email.
        </p>
      </div>
    </div>
  );
}
