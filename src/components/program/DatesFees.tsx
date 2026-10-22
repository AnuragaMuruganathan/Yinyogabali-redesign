import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BatchGroup } from "@/content/courses";
import { site } from "@/content/site";
import { formatRange, isUpcoming, todayInBali, usd } from "@/lib/dates";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Reveal, SplitHeading } from "@/components/ui/Motion";

export function DatesFees({ courseSlug, groups, courseName }: { courseSlug: string; groups: BatchGroup[]; courseName: string }) {
  const today = todayInBali();
  // Keep every group: one with no future batch says so instead of silently disappearing.
  const shown = groups.map((g) => ({ ...g, batches: g.batches.filter((b) => isUpcoming(b.start, today)) }));
  const anyUpcoming = shown.some((g) => g.batches.length);
  return (
    <section id="dates" className="section bg-sand">
      <div className="container-x">
        <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-2 md:items-end">
          <SplitHeading className="h2 text-earth">Dates &amp; fees</SplitHeading>
          <p className="lead max-w-md">Fees in USD, including accommodation and all meals.</p>
        </div>

        {!anyUpcoming ? (
          <div className="flex flex-col items-start gap-6 rounded-[var(--radius-card)] bg-cream p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <p className="h3 max-w-xl text-ink">New dates are being announced soon. Message us to reserve an early place.</p>
            <Button href={whatsappUrl(`Hi! When are the next dates for the ${courseName}?`)} icon={<WhatsAppIcon className="size-4" />}>
              Ask on WhatsApp
            </Button>
          </div>
        ) : (
          <div className="grid gap-8">
            {shown.map((g) => (
              <div key={g.label}>
                {groups.length > 1 ? <h3 className="h3 mb-4 text-ink">{g.label}</h3> : null}
                {g.batches.length === 0 ? (
                  <div className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] bg-cream px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
                    <p className="text-xl text-ink">New {g.label} dates soon — ask us to reserve an early place.</p>
                    <a
                      href={whatsappUrl(`Hi! When are the next dates for the ${g.label}?`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-earth/40 px-5 text-earth transition-colors hover:border-earth hover:bg-earth hover:text-cream"
                    >
                      <WhatsAppIcon className="size-4" /> Ask on WhatsApp
                    </a>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-[var(--radius-card)] bg-cream">
                    {/* Visual column heads only; each cell carries its own label for screen readers. */}
                    <div aria-hidden="true" className="label hidden grid-cols-[1.6fr_1fr_1fr_1fr_auto] gap-6 border-b border-earth/10 px-8 py-4 text-clay md:grid">
                      <span>Dates</span>
                      <span>Availability</span>
                      <span>Private room</span>
                      <span>Shared room</span>
                      <span className="w-[120px]" />
                    </div>
                    <Reveal stagger={0.06} as="ul">
                      {g.batches.map((b) => {
                        const href = `${site.applyPath}?course=${courseSlug}&date=${b.start}`;
                        const range = formatRange(b.start, b.end);
                        return (
                          <li key={b.start} className="grid grid-cols-2 items-center gap-x-6 gap-y-3 border-b border-earth/10 px-6 py-5 last:border-0 md:grid-cols-[1.6fr_1fr_1fr_1fr_auto] md:px-8">
                            <span className="col-span-2 text-2xl tabular-nums text-ink md:col-span-1">{range}</span>
                            <span className="col-span-2 md:col-span-1">
                              <span className={`chip ${/3 seats|fast/i.test(b.seats) ? "border-clay text-clay" : "text-sage-deep"}`}>{b.seats}</span>
                            </span>
                            <span className="text-xl tabular-nums">
                              <span className="label block text-clay md:sr-only">Private room</span>
                              {usd(b.private)}
                            </span>
                            <span className="text-xl tabular-nums">
                              <span className="label block text-clay md:sr-only">Shared room</span>
                              {usd(b.shared)}
                            </span>
                            <Link
                              href={href}
                              className="label col-span-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-sage-deep px-5 text-cream transition-colors hover:bg-sage-dark md:col-span-1 md:w-[120px]"
                            >
                              Book
                              <span className="sr-only">
                                {" "}
                                {groups.length > 1 ? `${g.label}, ` : ""}
                                {range}
                              </span>
                              <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
                            </Link>
                          </li>
                        );
                      })}
                    </Reveal>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        <p className="mt-5 text-lg text-earth">
          20% deposit secures your place · balance due 4 weeks before the start ·{" "}
          <Link href="/payment-terms-refund-policy/" className="underline decoration-earth/30 underline-offset-4 hover:decoration-earth">
            Payment terms
          </Link>
        </p>
      </div>
    </section>
  );
}
