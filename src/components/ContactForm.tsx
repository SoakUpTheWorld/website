"use client";

import { useState } from "react";
import type { ContactPayload } from "@/lib/types";

type Status = "idle" | "sending" | "done" | "error";

/*
  Shared form shell for the Custom batches, Travel advice and Contact forms.
  The page-specific form builds the payload and passes it to `send`.
*/
export function useContactSubmit() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function send(payload: ContactPayload) {
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("done");
      return true;
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
      return false;
    }
  }

  return { status, error, send, setError, setStatus };
}

export function FormMessage({ status, error, success }: { status: Status; error: string; success: string }) {
  if (status === "done") {
    return <p role="status" className="mt-4 rounded-lg border border-primary p-3 text-sm text-tealight">{success}</p>;
  }
  if (error) return <p role="alert" className="mt-4 text-sm text-danger">{error}</p>;
  return null;
}

/** Hidden spam-trap field. People never see it; bots fill it in. */
export function SpamTrap({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Company
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
