"use client";

import { useState } from "react";
import { contact } from "@/content/contact";
import { FormMessage, SpamTrap, useContactSubmit } from "./ContactForm";

const f = contact.form;

/* The simple "Contact us" form: name, email, message. */
export function ContactUsForm() {
  const { status, error, send, setError } = useContactSubmit();
  const [trap, setTrap] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const v = (name: string) => String(data.get(name) ?? "").trim();

    if (!v("name")) return setError("Please add your name so we know who to reply to.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) return setError("Please add a valid email address.");
    if (!v("message")) return setError("Please write a short message.");

    const ok = await send({
      type: "contact",
      name: v("name"),
      email: v("email"),
      company: trap,
      subject: `Contact form — ${v("name")}`,
      fields: [{ label: "Message", value: v("message") }],
    });
    if (ok) form.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative p-6">
      <h2 className="font-display text-2xl">{f.title}</h2>
      <p className="hint mt-1">Fields marked * are required.</p>

      <div className="mt-4 grid gap-4">
        <label className="block"><span className="label">Your name *</span>
          <input name="name" className="field" autoComplete="name" required />
        </label>
        <label className="block"><span className="label">Email *</span>
          <input name="email" type="email" className="field" autoComplete="email" required />
        </label>
        <label className="block"><span className="label">Message *</span>
          <textarea name="message" rows={6} className="field" placeholder={f.placeholder} required />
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
