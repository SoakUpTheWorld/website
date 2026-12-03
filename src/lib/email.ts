import { promises as fs } from "node:fs";
import path from "node:path";

/*
  Where messages go if ORDER_EMAIL isn't set on the host. This file only runs on the
  server, so the address is never sent to visitors' browsers or shown anywhere on the site.
*/
const DEFAULT_RECIPIENT = "soakuptheworld@yahoo.com";

type Result = { ok: true } | { ok: false; status: number; error: string };

/*
  Sends a notification email through Resend (https://resend.com).
  Needs RESEND_API_KEY and ORDER_EMAIL in the environment — see .env.example.

  - Not configured while developing on your computer: the message is printed to
    the terminal and saved in ./orders so nothing is lost.
  - Not configured on the live site: we return an error, so a customer is never
    told "sent" when nothing actually reached you.
*/
export async function notify(opts: {
  subject: string;
  text: string;
  replyTo?: string;
  /** Used for the file name in dev. */
  kind: string;
}): Promise<Result> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ORDER_EMAIL || DEFAULT_RECIPIENT;
  const from = process.env.ORDER_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      console.error("RESEND_API_KEY is not set — message was NOT delivered:", opts.subject);
      return {
        ok: false,
        status: 503,
        error: "We couldn't send that just now. Please try again in a few minutes.",
      };
    }
    console.log(`\n===== ${opts.kind.toUpperCase()} (email not configured) =====\n${opts.subject}\n\n${opts.text}\n=====\n`);
    try {
      const dir = path.join(process.cwd(), "orders");
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(
        path.join(dir, `${Date.now()}-${opts.kind}.txt`),
        `${opts.subject}\n\n${opts.text}\n`,
      );
    } catch {
      /* ignore — console output above is enough in dev */
    }
    return { ok: true };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: opts.subject,
        text: opts.text,
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return { ok: false, status: 502, error: "We couldn't send that just now. Please try again in a few minutes." };
    }
    return { ok: true };
  } catch (err) {
    console.error("Resend request failed:", err);
    return { ok: false, status: 502, error: "We couldn't send that just now. Please try again in a few minutes." };
  }
}
