"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { mailtoUrl } from "@/lib/whatsapp";

const input =
  "h-12 rounded-full border border-cream/60 bg-cream/10 px-5 text-lg text-cream placeholder:text-cream/70 hover:border-cream focus-visible:border-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream";

/**
 * Free e-book request. There is no backend yet, so submitting opens a pre-filled
 * email to the school. Swap `onSubmit` for a newsletter API (Mailchimp, Brevo…) later.
 */
export function EbookForm() {
  const [sent, setSent] = useState(false);
  const message = useRef<HTMLParagraphElement>(null);

  // The form disappears on success, so move focus to the message instead of <body>.
  useEffect(() => {
    if (sent) message.current?.focus();
  }, [sent]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    window.location.href = mailtoUrl(
      "Free Yin Yoga Guide request",
      `Hello Yin Yoga Bali,\n\nPlease send me the free Yin Yoga e-book.\n\nName: ${name}\nEmail: ${email}`,
    );
    setSent(true);
  }

  return (
    <div>
      {/* Always in the DOM, so screen readers announce the message when it fills in. */}
      <div role="status">
        {sent && (
          <p ref={message} tabIndex={-1} className="flex items-center gap-3 rounded-2xl bg-cream/10 p-5 text-xl focus-visible:outline-cream">
            <Check className="size-6 shrink-0" strokeWidth={1.5} />
            Thank you — your email app has opened. Send the message and your guide is on its way.
          </p>
        )}
      </div>
      {!sent && (
        <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="label text-cream">First name</span>
            <input name="name" required autoComplete="given-name" className={input} placeholder="Your name…" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="label text-cream">Email</span>
            <input name="email" type="email" spellCheck={false} required autoComplete="email" className={input} placeholder="you@email.com" />
          </label>
          <button
            type="submit"
            className="label h-12 rounded-full bg-cream px-7 text-ink transition-colors hover:bg-white focus-visible:outline-cream focus-visible:shadow-none sm:col-span-2"
          >
            Send Me the Guide
          </button>
          <p className="text-base text-cream sm:col-span-2">Opens your email app with the request ready to send — we reply with the guide.</p>
        </form>
      )}
    </div>
  );
}
