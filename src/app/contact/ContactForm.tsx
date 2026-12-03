"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/**
 * Sends messages through Web3Forms (free) to the email you register there.
 * Set NEXT_PUBLIC_WEB3FORMS_KEY. Without a key the form is not shown and
 * readers use the email link instead, so no message is ever lost.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Without a Web3Forms key the page shows the email address instead.
  if (!site.web3formsKey) return null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    data.append("access_key", site.web3formsKey);
    data.append("subject", `New message from ${site.name}`);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      setStatus(json.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-ink px-6 py-12 text-center" role="status">
        <p className="font-display text-2xl">Thank you, your message was sent!</p>
        <p className="mt-2 text-ink/75">We will get back to you within 24 hours.</p>
      </div>
    );
  }

  const field = "mt-2 w-full border border-line bg-paper px-4 py-3 outline-none transition focus:border-ink";
  return (
    <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="kicker text-ink">Name</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="kicker text-ink">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="kicker text-ink">Message</label>
        <textarea id="message" name="message" required rows={4} className={`${field} resize-y`} />
      </div>
      {/* Spam trap for bots */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-ink px-7 py-3 text-sm font-semibold uppercase tracking-wider text-paper hover:bg-accent disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" ? (
        <p className="text-red-700" role="alert">
          Sorry, something went wrong.{site.contactEmail ? ` Please email us at ${site.contactEmail}.` : " Please try again in a moment."}
        </p>
      ) : null}
    </form>
  );
}
