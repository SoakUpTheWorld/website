"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { holidayDeal, holidayPrice, holidayTotal, type HolidayCandle } from "@/content/holiday";
import { holidayLabels } from "@/content/images";
import { site } from "@/content/site";
import { useCart } from "@/context/CartContext";
import { money, newId } from "@/lib/format";
import { HolidayArt } from "./CandleArt";
import { AddedNote } from "./AddedNote";
import { FactList } from "./FactList";
import { Img } from "./Img";
import { QuantityStepper } from "./QuantityStepper";

export function HolidayCandleDetail({ candle }: { candle: HolidayCandle }) {
  const { add } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const label = holidayLabels[candle.slug];

  function handleAdd(goToOrder: boolean) {
    add({
      kind: "holiday",
      id: newId(),
      slug: candle.slug,
      label: candle.name,
      color: candle.waxName,
      waxHex: candle.waxHex,
      size: "8oz",
      country: candle.country,
      scentNotes: candle.scentNotes,
      quantity,
      unitPrice: holidayPrice,
    });
    if (goToOrder) router.push("/order");
    else {
      setAdded(true);
      setTimeout(() => setAdded(false), 6000);
    }
  }

  return (
    <div className="grid gap-10 py-12 md:grid-cols-2">
      <div className="space-y-4 md:sticky md:top-28 md:self-start">
        <div className="card max-w-sm overflow-hidden">
          <HolidayArt slug={candle.slug} hex={candle.waxHex} />
        </div>
        {label && <Img pic={label} className="w-full max-w-sm rounded-lg border border-line bg-white" />}
      </div>

      <div>
        <p className="eyebrow">Holidays Around the World · {candle.country}</p>
        <h1 className="mt-2 font-display text-4xl">{candle.name}</h1>
        <p className="mt-3 text-muted">{candle.story}</p>

        <div className="mt-6">
          <FactList
            facts={[
              { label: "Scent", value: candle.scentNotes.join(" · ") },
              { label: "Size", value: "8 oz jar" },
              { label: "Burn time", value: site.burnTime["8oz"] },
              { label: "Wax", value: site.wax },
            ]}
          />
        </div>

        <p className="mt-6 text-sm">
          <b>{money(holidayPrice)}</b> each · <b>{holidayDeal.quantity} for {money(holidayDeal.price)}</b>
          <span className="text-muted"> — mix and match any seasonal candles</span>
        </p>

        <div className="mt-4 flex items-center gap-4">
          <span className="label !mb-0">Quantity</span>
          <QuantityStepper value={quantity} onChange={setQuantity} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" onClick={() => handleAdd(false)}>
            Add to order — {money(holidayTotal(quantity))}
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
