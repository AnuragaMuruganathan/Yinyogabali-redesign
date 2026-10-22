import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { retreats } from "@/content/retreats";
import { Parallax, Reveal, SplitHeading } from "@/components/ui/Motion";

// Retreats held outside Bali, named up front so a Croatian retreat doesn't surprise anyone.
const abroad = retreats.filter((r) => !r.location.includes("Bali")).map((r) => r.location);

export function Retreats() {
  return (
    <section className="grid bg-ink text-cream md:grid-cols-2">
      <div className="container-x grid gap-4 pb-8 pt-10 md:col-span-2 md:grid-cols-2 md:items-end md:pb-10 md:pt-12">
        <SplitHeading className="h2">Yoga Retreats</SplitHeading>
        <Reveal>
          <p className="lead max-w-md text-cream/85 md:ml-auto md:text-right">
            In Bali{abroad.length > 0 && <> and abroad — also in {abroad.join(", ")}</>}. Prices are shown in each retreat&rsquo;s own currency.
          </p>
        </Reveal>
      </div>
      {retreats.map((r) => (
        <Link
          key={r.slug}
          href={r.path}
          className="group relative flex min-h-[60svh] flex-col justify-end overflow-hidden p-6 text-cream focus-tile md:min-h-[720px] md:p-12"
        >
          <Parallax className="absolute inset-0" amount={14}>
            <Image
              src={r.card}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-soft)] group-hover:scale-105"
            />
          </Parallax>
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/5" />
          <div className="relative">
            <ul className="flex flex-wrap gap-2">
              <li className="chip text-cream">{r.location}</li>
              <li className="chip text-cream">{r.duration}</li>
            </ul>
            <h3 className="mt-5 max-w-lg text-[2.5rem] leading-[1] md:text-[3.5rem]">{r.name}</h3>
            <p className="mt-4 max-w-md text-lg text-cream/80">{r.intro}</p>
            <div className="mt-7 flex items-center justify-between border-t border-cream/20 pt-5">
              <p className="text-2xl tabular-nums">
                <span className="label mr-2 text-cream/70">From</span>
                {r.fromPrice}
                <span className="label ml-2 text-cream/70">{r.currency}</span>
              </p>
              <span className="flex size-12 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-500 group-hover:translate-x-1">
                <ArrowRight className="size-5" strokeWidth={1.4} />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
