"use client";

import { useState } from "react";
import { travel } from "@/content/travel";
import { DestinationPicker } from "./DestinationPicker";
import { FormMessage, SpamTrap, useContactSubmit } from "./ContactForm";

const f = travel.form;

export function TravelForm() {
  const { status, error, send, setError } = useContactSubmit();
  const [destinations, setDestinations] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [trap, setTrap] = useState("");

  const toggleInterest = (name: string) =>
    setInterests((prev) => (prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const v = (name: string) => String(data.get(name) ?? "").trim();

    if (destinations.length === 0) return setError("Tell us where you're going — search for a place and pick it from the list.");
    if (!v("name")) return setError("Please add your name so we know who to reply to.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) return setError("Please add a valid email address.");

    const ok = await send({
      type: "travel",
      name: v("name"),
      email: v("email"),
      company: trap,
      subject: `Itinerary request — ${destinations.join(" / ")}`,
      fields: [
        { label: "Destination(s)", value: destinations.join("; ") },
        { label: "When", value: v("when") },
        { label: "Travelers", value: v("who") },
        { label: "What matters most", value: interests.join(", ") },
        { label: "About the trip", value: v("notes") },
      ],
    });
    if (ok) {
      form.reset();
      setDestinations([]);
      setInterests([]);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative p-6">
      <h2 className="font-display text-2xl">{f.title}</h2>
      <p className="hint mt-1">Fields marked * are required.</p>

      <div className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <span className="label">Where are you going? *</span>
          <DestinationPicker
            options={travel.destinations.map((d) => d.name)}
            value={destinations}
            onChange={setDestinations}
            placeholder={f.searchPlaceholder}
          />
        </div>
        <label className="block"><span className="label">Your name *</span>
          <input name="name" className="field" autoComplete="name" required />
        </label>
        <label className="block"><span className="label">Email *</span>
          <input name="email" type="email" className="field" autoComplete="email" required />
        </label>
        <label className="block"><span className="label">When are you going?</span>
          <input name="when" className="field" placeholder="e.g. late May, 10 days" />
        </label>
        <label className="block"><span className="label">Who&apos;s traveling?</span>
          <input name="who" className="field" placeholder="e.g. 2 adults, 1 teen" />
        </label>
        <div className="sm:col-span-2">
          <span className="label">What matters most?</span>
          <div className="flex flex-wrap gap-2">
            {travel.interests.map((i) => (
              <button key={i} type="button" className="chip" aria-pressed={interests.includes(i)} onClick={() => toggleInterest(i)}>
                {i}
              </button>
            ))}
          </div>
        </div>
        <label className="block sm:col-span-2"><span className="label">Tell us about the trip</span>
          <textarea name="notes" rows={4} className="field" placeholder={f.notesPlaceholder} />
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
