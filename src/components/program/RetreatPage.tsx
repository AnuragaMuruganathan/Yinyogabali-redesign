import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Retreat } from "@/content/retreats";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { CtaBand } from "@/components/ui/CtaBand";
import { ClipReveal, Reveal, SplitHeading } from "@/components/ui/Motion";
import { formatPrice, formatRange, isUpcoming } from "@/lib/dates";
import { whatsappUrl } from "@/lib/whatsapp";
import { JsonLd } from "@/lib/seo";
import { ProgramHero } from "./ProgramHero";
import { SectionNav } from "./SectionNav";
import { Inclusions } from "./Inclusions";
import { Schedule } from "./Schedule";

/** Column span for the trailing photo so it fills the rest of the last row (2 cols on mobile, 4 on lg). */
function fillSpan(n: number) {
  const sm = n % 2 === 0 ? "col-span-2" : "col-span-1";
  const lg = ["lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][n % 4];
  return `${sm} ${lg}`;
}

/** 3200 → "€3,200 EUR" style pair, so the currency is never ambiguous. */
function Price({ amount, currency, codeClass = "" }: { amount: number; currency: Retreat["currency"]; codeClass?: string }) {
  return (
    <span className="tabular-nums">
      {formatPrice(amount, currency)}
      <span className={`label ml-1.5 align-middle text-[0.65rem] ${codeClass}`}>{currency}</span>
    </span>
  );
}

export function RetreatPage({ retreat }: { retreat: Retreat }) {
  const upcoming = retreat.dates.filter((d) => isUpcoming(d.start));
  const hasDates = upcoming.length > 0;
  const dateLabel = hasDates ? formatRange(upcoming[0].start, upcoming[0].end) : "New dates soon";
  const wa = whatsappUrl(`Hi! I'd love to join the ${retreat.name}. When are the next dates?`);
  const apply = `${site.applyPath}?course=${retreat.slug}`;
  const gainsLabel = "What you’ll gain";
  // One label per action: the form is always "Reserve Your Place", chat is always "Ask on WhatsApp".
  const reserveLabel = "Reserve Your Place";
  const waLabel = "Ask on WhatsApp";

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "highlights", label: "Highlights" },
    ...(retreat.gains ? [{ id: "gain", label: gainsLabel }] : []),
    { id: "included", label: "What’s included" },
    { id: "schedule", label: "Daily schedule" },
    { id: "packages", label: "Packages" },
  ];

  const eventLd = upcoming.map((d) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: retreat.title,
    startDate: d.start,
    endDate: d.end,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: retreat.location },
    organizer: { "@type": "Organization", name: site.legalName, url: site.url },
  }));

  const fromAmount = Math.min(...retreat.packages.map((p) => p.price));
  const threeUp = retreat.packages.length === 3;
  // Package photos fill a 260px-tall strip; a 16:9 source needs ~462px of width to cover it without upscaling.
  const packageSizes = (n: number) =>
    n > 1
      ? threeUp
        ? "(min-width: 1024px) 240px, 50vw"
        : "(min-width: 768px) 25vw, 50vw"
      : threeUp
        ? "(min-width: 1024px) 480px, 100vw"
        : "(min-width: 768px) 50vw, 100vw";

  const highlightCols = !retreat.images.highlight && retreat.highlights.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <>
      <ProgramHero
        images={retreat.hero}
        title={retreat.title}
        lead={retreat.intro}
        chips={[retreat.location, retreat.duration, `From ${retreat.fromPrice}`]}
        actions={
          <>
            {hasDates ? (
              <Button href={apply} variant="light">
                {reserveLabel}
              </Button>
            ) : (
              <Button href={wa} variant="light" icon={<WhatsAppIcon className="size-4" />}>
                {waLabel}
              </Button>
            )}
            {retreat.brochureUrl && (
              <Button href={retreat.brochureUrl} variant="ghost-light">
                Brochure
              </Button>
            )}
          </>
        }
        aside={
          <div className="rounded-2xl bg-cream/10 p-5 pr-8 backdrop-blur-md">
            <p className="label text-cream/70">Dates</p>
            <p className="text-2xl leading-tight">{dateLabel}</p>
          </div>
        }
      />
      {/* The section nav stays stuck only until the closing band. */}
      <div>
        <SectionNav
          items={sections}
          cta={
            hasDates ? (
              <Button href={apply} className="min-h-11 py-2">
                {reserveLabel}
              </Button>
            ) : (
              <Button href={wa} className="min-h-11 py-2" icon={<WhatsAppIcon className="size-4" />}>
                {waLabel}
              </Button>
            )
          }
        />

        <section id="overview" className="section">
          <div className="container-x grid gap-3 lg:grid-cols-12">
            <ClipReveal className="relative min-h-[360px] overflow-hidden rounded-[var(--radius-card)] lg:col-span-7">
              <Image src={retreat.images.overview} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </ClipReveal>
            <div className="flex flex-col gap-8 rounded-[var(--radius-card)] bg-sand-soft p-7 md:p-12 lg:col-span-5">
              <div>
                <SplitHeading className="h2 text-sage-deep">{`${retreat.duration.toLowerCase()} of pure bliss`}</SplitHeading>
                <p className="lead mt-5">{retreat.description}</p>
              </div>
              {/* Wider first column so "Tribalj, Croatia" keeps to one line like its neighbours. */}
              <dl className="mt-auto grid grid-cols-[1.5fr_1fr_1fr] gap-px overflow-hidden rounded-2xl bg-earth/10">
                {(
                  [
                    ["Where", retreat.location],
                    ["Length", retreat.duration],
                    ["From", <Price key="from" amount={fromAmount} currency={retreat.currency} />],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="bg-sand-soft p-4">
                    <dt className="label text-clay">{k}</dt>
                    <dd className="mt-2 text-lg leading-tight text-balance text-ink md:text-xl">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="highlights" className="section bg-sand-soft">
          <div className="container-x">
            <SplitHeading className="h2 mb-8 text-sage-deep md:mb-10">Retreat highlights</SplitHeading>
            <Reveal stagger={0.06} className={`grid grid-cols-2 gap-3 ${highlightCols}`}>
              {retreat.highlights.map((h, i) => (
                <article
                  key={h.title}
                  className={`flex flex-col gap-4 rounded-[var(--radius-card)] p-5 md:min-h-[200px] md:gap-6 md:p-6 ${i === 0 ? "bg-sage-deep text-cream" : "bg-cream"}`}
                >
                  <span className={`label ${i === 0 ? "text-cream/90" : "text-clay"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[1.35rem] leading-[1.12] md:text-[1.6rem]">{h.title}</h3>
                    {/* Full-strength text on the green card: cream at 85% fell below 4.5:1 there. */}
                    <p className={`mt-2 text-base leading-snug md:text-lg ${i === 0 ? "" : "opacity-85"}`}>{h.text}</p>
                  </div>
                </article>
              ))}
              {retreat.images.highlight && (
                <div className={`relative min-h-[200px] overflow-hidden rounded-[var(--radius-card)] ${fillSpan(retreat.highlights.length)}`}>
                  <Image src={retreat.images.highlight} alt="" fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
                </div>
              )}
            </Reveal>
          </div>
        </section>

        {retreat.gains && (
          <section id="gain" className="section grain bg-sage-deep text-cream">
            <div className="container-x relative z-[2] grid gap-10 lg:grid-cols-12">
              <SplitHeading className="h2 lg:col-span-5">{gainsLabel}</SplitHeading>
              <Reveal stagger={0.08} as="ul" className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-cream/15 sm:grid-cols-2 lg:col-span-7">
                {retreat.gains.map((g) => (
                  <li key={g} className="flex gap-4 bg-sage-deep p-6 text-2xl leading-snug">
                    <Check className="mt-1 size-5 shrink-0" strokeWidth={1.6} />
                    {g}
                  </li>
                ))}
              </Reveal>
            </div>
          </section>
        )}

        <Inclusions items={retreat.included} />
        <Schedule items={retreat.schedule} image={retreat.images.schedule} title="A day on retreat" />

        <section id="packages" className="section bg-sand">
          <div className="container-x">
            <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-2 md:items-end">
              <SplitHeading className="h2 text-earth">Accommodation packages</SplitHeading>
              {retreat.paymentNote && <p className="lead max-w-md">{retreat.paymentNote}</p>}
            </div>
            <Reveal stagger={0.1} className={`grid gap-3 ${threeUp ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
              {retreat.packages.map((p) => (
                <article key={p.name} className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-cream">
                  <div className={`grid h-[260px] gap-1 ${p.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                    {p.images.map((src) => (
                      <div key={src} className="relative overflow-hidden">
                        <Image src={src} alt="" fill sizes={packageSizes(p.images.length)} className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="h3 text-ink">{p.name}</h3>
                      <p className="shrink-0 text-3xl text-ink">
                        <Price amount={p.price} currency={retreat.currency} codeClass="text-clay" />
                      </p>
                    </div>
                    <ul className="grid gap-2 text-lg">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-sage-deep" strokeWidth={2} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {hasDates ? (
                      <Link
                        href={`${apply}&package=${encodeURIComponent(p.name)}`}
                        className="label mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sage-deep text-cream transition-colors hover:bg-sage-dark"
                      >
                        {reserveLabel}
                        <span className="sr-only">: {p.name}</span>
                        <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
                      </Link>
                    ) : (
                      <a
                        href={whatsappUrl(`Hi! I'm interested in the ${p.name} for the ${retreat.name}. When are the next dates?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="label mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-earth/40 text-earth transition-colors hover:border-earth hover:bg-earth hover:text-cream"
                      >
                        <WhatsAppIcon className="size-4" /> {waLabel}
                        <span className="sr-only">: {p.name}</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </Reveal>
            {!hasDates && (
              <p className="mt-5 text-lg">New dates are being scheduled — ask on WhatsApp to be first to know.</p>
            )}
          </div>
        </section>
      </div>

      <CtaBand
        title={retreat.closing}
        lead={retreat.closingLead ?? (hasDates ? "Limited places. Reserve yours or ask us anything." : "New dates are on the way — join the waitlist or ask us anything.")}
        image={retreat.images.cta}
        message={`Hi! I'd love to join the ${retreat.name}.`}
        applyHref={apply}
        label={hasDates ? reserveLabel : "Join the waitlist"}
      />
      {eventLd.map((e, i) => (
        <JsonLd key={i} data={e} />
      ))}
    </>
  );
}
