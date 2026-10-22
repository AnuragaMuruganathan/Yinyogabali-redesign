import type { ReactNode } from "react";
import { HeroDrift } from "@/components/ui/HeroDrift";
import { Slideshow } from "@/components/ui/Slideshow";
import { SplitHeading } from "@/components/ui/Motion";

export function ProgramHero({
  images,
  title,
  lead,
  chips,
  actions,
  aside,
}: {
  images: string[];
  title: string;
  lead: string;
  chips: string[];
  actions: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-cream">
      <HeroDrift>
        <Slideshow images={images} />
      </HeroDrift>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/40" />
      <div className="container-x relative pb-10 pt-40 md:pb-14">
        <ul className="flex flex-wrap gap-2 animate-[fadeUp_1s_var(--ease-soft)_0.2s_both]">
          {chips.map((c) => (
            <li key={c} className="chip bg-ink/25 text-cream backdrop-blur-sm max-sm:px-3 max-sm:text-[0.68rem]">
              {c}
            </li>
          ))}
        </ul>
        <SplitHeading as="h1" immediate delay={0.1} className="mt-6 max-w-5xl text-[clamp(2.75rem,6.4vw,6.25rem)] leading-[0.98] tracking-[-0.03em]">
          {title}
        </SplitHeading>
        <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl animate-[fadeUp_1.2s_var(--ease-soft)_0.6s_both]">
            <p className="lead text-cream/85">{lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">{actions}</div>
          </div>
          {aside && <div className="animate-[fadeUp_1.2s_var(--ease-soft)_0.8s_both]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
