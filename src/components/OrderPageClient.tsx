"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { useCart } from "@/context/CartContext";
import { describeItem, itemHex, itemKindLabel } from "@/lib/items";
import { money } from "@/lib/format";
import type { Fulfillment, OrderPayload } from "@/lib/types";
import { QuantityStepper } from "./QuantityStepper";

type Status = "idle" | "submitting" | "done" | "error";

export function OrderPageClient() {
  const { items, total, updateQuantity, remove, clear } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const canSubmit =
    items.length > 0 && name.trim() && email.trim() && (method === "pickup" || address.trim()) && status !== "submitting";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus("submitting");
    setErrorMsg("");

    const fulfillment: Fulfillment =
      method === "pickup" ? { method: "pickup" } : { method: "delivery", address: address.trim() };
    const payload: OrderPayload = {
      customer: { name: name.trim(), email: email.trim(), phone: phone.trim() },
      fulfillment,
      items,
      notes: notes.trim(),
      total,
    };

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("done");
      clear();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="py-20 text-center">
        <h1 className="font-display text-4xl">Order received</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Thanks, {name.split(" ")[0]}. We&apos;ll email {email} to confirm the details, the total, and{" "}
          {method === "pickup" ? "a pickup time" : "delivery"}. Nothing has been charged.
        </p>
        <Link href="/candles" className="btn-primary mt-6">Back to the candles</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-display text-4xl">Your order is empty</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">Add a candle or build a custom one to get started.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/candles" className="btn-primary">Shop candles</Link>
          <Link href="/candles/custom" className="btn-outline">Build custom</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 py-12 md:grid-cols-[1fr_22rem]">
      <div>
        <h1 className="font-display text-4xl">Your order</h1>
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item.id} className="card flex gap-4 p-4">
              <span
                aria-hidden
                className="h-16 w-12 shrink-0 rounded-md border border-white/20"
                style={{ backgroundColor: itemHex(item) }}
              />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-xs uppercase tracking-widest text-primary">{itemKindLabel(item)}</p>
                  </div>
                  <p className="text-sm tabular-nums">{money(item.unitPrice)} ea</p>
                </div>
                <p className="mt-1 text-sm text-muted">{describeItem(item)}</p>
                <div className="mt-3 flex items-center gap-4">
                  <QuantityStepper value={item.quantity} onChange={(n) => updateQuantity(item.id, n)} />
                  <button type="button" onClick={() => remove(item.id)} className="text-xs text-muted underline hover:text-danger">
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <h2 className="font-display text-2xl">Your details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="label">Name *</span>
              <input className="field" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label className="block"><span className="label">Email *</span>
              <input type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>
            <label className="block"><span className="label">Phone</span>
              <input type="tel" className="field" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>
          </div>

          <fieldset>
            <legend className="label">Pickup or delivery *</legend>
            <p className="hint">{site.fulfillmentNote}</p>
            <div className="flex gap-2">
              {(["pickup", "delivery"] as const).map((m) => (
                <label key={m} className="chip cursor-pointer" aria-pressed={method === m}>
                  <input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} className="sr-only" />
                  {m === "pickup" ? "Local pickup" : "Local delivery"}
                </label>
              ))}
            </div>
            {method === "delivery" && (
              <label className="mt-3 block"><span className="label">Delivery address *</span>
                <textarea className="field" rows={2} value={address} onChange={(e) => setAddress(e.target.value)} required />
              </label>
            )}
          </fieldset>

          <label className="block"><span className="label">Order notes (optional)</span>
            <textarea className="field" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Timing, an event date, gift wrapping…" />
          </label>

          {status === "error" && <p role="alert" className="text-sm text-danger">{errorMsg}</p>}

          <button type="submit" disabled={!canSubmit} className="btn-primary w-full">
            {status === "submitting" ? "Sending…" : "Send order request"}
          </button>
          <p className="text-center text-xs text-muted">
            This sends us your request. We reply by email to confirm the total and arrange{" "}
            {method === "pickup" ? "pickup" : "delivery"} — no payment is taken here.
          </p>
        </form>
      </div>

      <aside className="md:sticky md:top-28 md:self-start">
        <div className="card p-5">
          <h2 className="font-display text-lg">Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between gap-3">
                <dt className="text-muted">{item.label} × {item.quantity}</dt>
                <dd className="tabular-nums">{money(item.unitPrice * item.quantity)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
            <span className="text-sm font-semibold">Estimated total</span>
            <span className="font-display text-xl">{money(total)}</span>
          </div>
          <p className="mt-2 text-xs text-muted">Final total confirmed by email. Custom prices are estimates.</p>
        </div>
      </aside>
    </div>
  );
}
