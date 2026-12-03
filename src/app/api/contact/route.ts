import { NextResponse } from "next/server";
import { notify } from "@/lib/email";
import type { ContactPayload } from "@/lib/types";

export const runtime = "nodejs";

/* Receives the Custom batches, Travel advice and Contact forms and emails them to you. */
export async function POST(request: Request) {
  let p: ContactPayload;
  try {
    p = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam trap: bots fill the hidden field, people don't. Pretend it worked.
  if (p.company) return NextResponse.json({ ok: true });

  if (!["batch", "travel", "contact"].includes(p.type)) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (!p.name?.trim()) return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email ?? "")) {
    return NextResponse.json({ error: "Please add a valid email address." }, { status: 400 });
  }
  if (!Array.isArray(p.fields) || p.fields.length > 30) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const clip = (s: unknown, n: number) => String(s ?? "").slice(0, n);
  const heading = { batch: "CUSTOM BATCH REQUEST", travel: "ITINERARY REQUEST", contact: "MESSAGE FROM THE CONTACT FORM" }[p.type];
  const text = [
    heading,
    "",
    `Name:  ${clip(p.name, 120)}`,
    `Email: ${clip(p.email, 200)}`,
    "",
    ...p.fields.map((f) => `${clip(f.label, 80)}:\n  ${clip(f.value, 3000) || "—"}`),
    "",
    "Reply to this email to reach them.",
  ].join("\n");

  const result = await notify({
    subject: clip(p.subject, 200) || heading,
    text,
    replyTo: p.email,
    kind: p.type,
  });
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ ok: true });
}
