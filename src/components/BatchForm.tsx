"use client";

import { useState } from "react";
import { batches } from "@/content/batches";
import { FormMessage, SpamTrap, useContactSubmit } from "./ContactForm";

const f = batches.form;

export function BatchForm() {
  const { status, error, send, setError } = useContactSubmit();
  const [trap, setTrap] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = (name: string) => String((new FormData(form).get(name) ?? "")).trim();

    if (!v("name")) return setError("Please add your name so we know who to reply to.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) return setError("Please add a valid email address.");
    if (!v("quantity") || Number(v("quantity")) < 1) return setError("Tell us roughly how many candles you need.");

    const ok = await send({
      type: "batch",
      name: v("name"),
      email: v("email"),
      company: trap,
      subject: `Custom batch request — ${v("name")} (${v("occasion")})`,
      fields: [
        { label: "Phone", value: v("phone") },
        { label: "Occasion", value: v("occasion") },
        { label: "Event date", value: v("date") },
        { label: "Quantity", value: v("quantity") },
        { label: "Container", value: v("container") },
        { label: "Scents and colors", value: v("scents") },
        { label: "Label wording and artwork", value: v("label") },
        { label: "Notes", value: v("notes") },
      ],
    });
    if (ok) form.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative p-6">
      <h2 className="font-display text-2xl">{f.title}</h2>
      <p className="hint mt-1">Fields marked * are required.</p>

      <div className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <label className="block"><span className="label">Your name *</span>
          <input name="name" className="field" autoComplete="name" required />
        </label>
        <label className="block"><span className="label">Email *</span>
          <input name="email" type="email" className="field" autoComplete="email" required />
        </label>
        <label className="block"><span className="label">Phone</span>
          <input name="phone" type="tel" className="field" autoComplete="tel" />
        </label>
        <label className="block"><span className="label">Occasion</span>
          <select name="occasion" className="field">
            {f.occasions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="block"><span className="label">Event date</span>
          <input name="date" type="date" className="field" />
        </label>
        <label className="block"><span className="label">How many candles? *</span>
          <input name="quantity" type="number" min={1} inputMode="numeric" className="field" required />
        </label>
        <label className="block sm:col-span-2"><span className="label">Container</span>
          <select name="container" className="field">
            {f.containers.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="block sm:col-span-2"><span className="label">Scents and colors</span>
          <textarea name="scents" rows={3} className="field" placeholder={f.placeholders.scents} />
        </label>
        <label className="block sm:col-span-2"><span className="label">Label wording and artwork</span>
          <textarea name="label" rows={3} className="field" placeholder={f.placeholders.label} />
        </label>
        <label className="block sm:col-span-2"><span className="label">Anything else?</span>
          <textarea name="notes" rows={3} className="field" />
        </label>
      </div>

      <SpamTrap value={trap} onChange={setTrap} />
      <button type="submit" disabled={status === "sending"} className="btn-primary mt-6 w-full">
        {status === "sending" ? "Sending…" : f.submit}
      </button>
      <FormMessage status={status} error={error} success={f.success} />
    </form>
  );
}
