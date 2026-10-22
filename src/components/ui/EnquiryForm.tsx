"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { Field, Input, Textarea } from "./Field";
import { mailtoUrl, whatsappUrl } from "@/lib/whatsapp";

type Via = "whatsapp" | "email";

/** Short contact form — sends the message through WhatsApp, or email as a fallback. */
export function EnquiryForm() {
  // Keep the link we tried to open: pop-up blockers can stop WhatsApp without telling us.
  const [sent, setSent] = useState<{ via: Via; href: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Read the clicked button from the event: state set in its onClick isn't visible here yet.
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via: Via = submitter?.value === "email" ? "email" : "whatsapp";
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    const message = String(d.get("message") ?? "").trim();
    const text = `Hello Yin Yoga Bali! I'm ${name} (${email}).\n\n${message}`;
    const href = via === "whatsapp" ? whatsappUrl(text) : mailtoUrl(`Enquiry from ${name}`, text);
    if (via === "whatsapp") window.open(href, "_blank", "noopener");
    else window.location.href = href;
    setSent({ via, href });
  }

  return (
    <form data-fab-avoid onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Name" required>
        <Input name="name" required autoComplete="name" placeholder="Your name…" />
      </Field>
      <Field label="Email" required>
        <Input name="email" type="email" required autoComplete="email" spellCheck={false} placeholder="you@email.com" />
      </Field>
      <Field label="Message" required className="sm:col-span-2">
        <Textarea name="message" required placeholder="e.g. Which dates suit the 200 hour training…" />
      </Field>
      <p className="text-base text-earth sm:col-span-2">Opens WhatsApp or your email app with your message pre-filled — just press send.</p>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button
          type="submit"
          value="whatsapp"
          className="label inline-flex min-h-12 items-center gap-2.5 rounded-full bg-sage-deep px-6 text-cream transition-colors hover:bg-sage-dark"
        >
          <WhatsAppIcon className="size-4" /> Send via WhatsApp
        </button>
        <button
          type="submit"
          value="email"
          className="label inline-flex min-h-12 items-center gap-2.5 rounded-full border border-earth/30 px-6 transition-colors hover:bg-earth hover:text-cream"
        >
          <Mail className="size-4" strokeWidth={1.6} /> Send via Email
        </button>
      </div>
      {/* Always in the DOM, so screen readers announce the message when it fills in. */}
      <div role="status" className="sm:col-span-2">
        {sent && (
          <p className="flex items-start gap-3 rounded-2xl bg-sage-deep/10 p-4 text-lg text-sage-dark">
            <Check className="mt-1 size-5 shrink-0" strokeWidth={1.6} />
            <span>
              Your message is ready — press send in {sent.via === "whatsapp" ? "WhatsApp" : "your email app"} and we&rsquo;ll reply within a day.{" "}
              <a
                href={sent.href}
                {...(sent.via === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="underline decoration-sage-dark/40 underline-offset-4 hover:decoration-sage-dark"
              >
                Didn&rsquo;t open? {sent.via === "whatsapp" ? "Open WhatsApp" : "Open your email app"}
              </a>
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
