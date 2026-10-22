"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Mail } from "lucide-react";
import { depositRate } from "@/content/policy";
import { programs, resolveProgram, upcomingDates } from "@/lib/programs";
import { mailtoUrl, whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./BrandIcons";
import { Field, Input, Select, Textarea } from "./Field";

const FLEXIBLE = "Next available / flexible";
// At least 7 digits, optionally with +, spaces, dots, dashes or brackets.
const PHONE_PATTERN = String.raw`\+?(?:[\s\(\)\.\-]*\d){7,}[\s\(\)\.\-]*`;

export function ApplyForm() {
  const params = useSearchParams();
  const [programId, setProgramId] = useState(() => resolveProgram(params.get("course"), params.get("date")));
  const program = programs.find((p) => p.id === programId)!;
  const dates = useMemo(() => upcomingDates(program), [program]);
  const initialDate = params.get("date");
  const [date, setDate] = useState(() => (dates.some((d) => d.value === initialDate) ? initialDate! : dates[0]?.value ?? FLEXIBLE));
  const pkg = params.get("package");
  const [room, setRoom] = useState(() => program.rooms.find((r) => pkg && r.startsWith(pkg)) ?? program.rooms[0]);
  // Keep the link we tried to open: pop-up blockers can stop WhatsApp without telling us.
  const [sent, setSent] = useState<{ via: "whatsapp" | "email"; href: string } | null>(null);
  const dirty = useRef(false);

  // Warn before leaving a half-filled form.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  function changeProgram(id: string) {
    const next = programs.find((p) => p.id === id)!;
    setProgramId(id);
    setDate(upcomingDates(next)[0]?.value ?? FLEXIBLE);
    setRoom(next.rooms[0]);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Read the clicked button from the event: state set in its onClick isn't visible here yet.
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const via = submitter?.value === "email" ? "email" : "whatsapp";
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const dateLabel = dates.find((x) => x.value === date)?.label ?? FLEXIBLE;
    const lines = [
      "Hello Yin Yoga Bali! I'd like to apply:",
      "",
      `Name: ${get("firstName")} ${get("lastName")}`,
      `Email: ${get("email")}`,
      `WhatsApp: ${get("phone")}`,
      `Country: ${get("country")}`,
      `Gender: ${get("gender")}`,
      `Programme: ${program.label}`,
      `Dates: ${dateLabel}`,
      `${program.roomLabel}: ${room}`,
      `Heard about you via: ${get("source") || "Not specified"}`,
      ...(get("message") ? ["", get("message")] : []),
    ];
    const text = lines.join("\n");
    const href = via === "whatsapp" ? whatsappUrl(text) : mailtoUrl(`Application: ${program.label} — ${get("firstName")} ${get("lastName")}`, text);
    // Sent on: the mailto: navigation below must not trigger the unsaved-changes prompt.
    dirty.current = false;
    if (via === "whatsapp") window.open(href, "_blank", "noopener");
    else window.location.href = href;
    setSent({ via, href });
  }

  return (
    <form
      data-fab-avoid
      onSubmit={onSubmit}
      onChange={() => {
        dirty.current = true;
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <Field label="First name" required>
        <Input name="firstName" required autoComplete="given-name" />
      </Field>
      <Field label="Last name" required>
        <Input name="lastName" required autoComplete="family-name" />
      </Field>
      <Field label="Email" required>
        <Input name="email" type="email" required autoComplete="email" spellCheck={false} />
      </Field>
      <Field label="WhatsApp number" hint="With country code, e.g. +44 — at least 7 digits" required>
        <Input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern={PHONE_PATTERN}
          title="Your WhatsApp number with country code, at least 7 digits"
          placeholder="+44 7700 900123"
        />
      </Field>
      <Field label="Country" required>
        <Input name="country" required autoComplete="country-name" />
      </Field>
      <Field label="Gender" required>
        <Select name="gender" required defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          <option>Female</option>
          <option>Male</option>
          <option>Prefer not to say</option>
        </Select>
      </Field>

      <Field label="Programme" className="sm:col-span-2">
        <Select name="program" value={programId} onChange={(e) => changeProgram(e.target.value)}>
          {programs.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Preferred dates" hint={dates.length ? undefined : "New dates are coming soon — we’ll send you the schedule."}>
        <Select name="date" value={date} onChange={(e) => setDate(e.target.value)}>
          {dates.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
          <option value={FLEXIBLE}>{FLEXIBLE}</option>
        </Select>
      </Field>
      <Field label={program.roomLabel}>
        <Select name="room" value={room} onChange={(e) => setRoom(e.target.value)}>
          {program.rooms.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </Select>
      </Field>
      <Field label="How did you hear about us?" className="sm:col-span-2">
        <Select name="source" defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          {["Google", "Instagram", "YouTube", "Other social media", "Friend or reference", "Yoga Alliance", "Other"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
      </Field>
      <Field label="Message (optional)" className="sm:col-span-2">
        <Textarea name="message" placeholder="Your yoga experience, dietary needs, questions…" />
      </Field>

      <div className="flex flex-col gap-4 sm:col-span-2">
        <p className="text-base text-earth">
          <span aria-hidden="true" className="text-clay">*</span> Required. We&rsquo;ll open WhatsApp (or your email app) with your details pre-filled — just press send.
        </p>
        <p className="text-base text-earth">
          By applying you agree to our{" "}
          <Link href="/payment-terms-refund-policy/" className="text-sage-deep underline decoration-sage/40 underline-offset-4 hover:decoration-sage-deep">
            payment &amp; refund policy
          </Link>
          . A {Math.round(depositRate * 100)}% deposit confirms your place.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            value="whatsapp"
            className="label inline-flex min-h-13 items-center gap-2.5 rounded-full bg-sage-deep px-7 text-cream transition-colors hover:bg-sage-dark"
          >
            <WhatsAppIcon className="size-4" /> Apply via WhatsApp
          </button>
          <button
            type="submit"
            value="email"
            className="label inline-flex min-h-13 items-center gap-2.5 rounded-full border border-earth/30 px-7 transition-colors hover:bg-earth hover:text-cream"
          >
            <Mail className="size-4" strokeWidth={1.6} /> Send via Email
          </button>
        </div>
        {/* Always in the DOM, so screen readers announce the message when it fills in. */}
        <div role="status">
          {sent && (
            <p className="flex items-start gap-3 rounded-2xl bg-sage-deep/10 p-4 text-lg text-sage-dark">
              <Check className="mt-1 size-5 shrink-0" strokeWidth={1.8} />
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
      </div>
    </form>
  );
}
