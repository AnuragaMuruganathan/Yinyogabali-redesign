import { Check } from "lucide-react";
import { Reveal, SplitHeading } from "@/components/ui/Motion";

export function Overview({
  id = "overview",
  title,
  intro,
  facts,
  takeaways,
  eligibility,
}: {
  id?: string;
  title: string;
  intro: string;
  facts: { label: string; value: string }[];
  takeaways: string[];
  eligibility: string;
}) {
  return (
    <section id={id} className="section">
      <div className="container-x grid gap-3 lg:grid-cols-12">
        <div className="rounded-[var(--radius-card)] bg-sand-soft p-7 md:p-12 lg:col-span-7">
          <SplitHeading className="h2 text-sage-deep">{title}</SplitHeading>
          <p className="lead mt-5 max-w-xl">{intro}</p>
          <Reveal stagger={0.05} as="ul" className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {takeaways.map((t) => (
              <li key={t} className="flex gap-3 text-lg leading-snug text-pretty text-ink">
                <span aria-hidden="true" className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sage-deep text-cream">
                  <Check className="size-3.5" strokeWidth={2} />
                </span>
                {t}
              </li>
            ))}
          </Reveal>
        </div>

        <div id="eligibility" className="flex flex-col gap-3 lg:col-span-5">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-earth/10">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-2 bg-sand-soft p-5 md:p-6">
                <dt className="label text-clay">{f.label}</dt>
                <dd className="text-xl leading-tight text-balance text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-1 flex-col justify-center rounded-[var(--radius-card)] bg-sage-deep p-7 text-cream md:p-8">
            <p className="label text-cream/70">Who can join</p>
            <p className="mt-3 text-2xl leading-snug">{eligibility}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
