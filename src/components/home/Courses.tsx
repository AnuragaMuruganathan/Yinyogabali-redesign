import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courses } from "@/content/courses";
import { formatRange, nextBatch } from "@/lib/dates";
import { Reveal, SplitHeading } from "@/components/ui/Motion";

// Keep the people in frame on the tall card crops (keyed by photo, so a new photo falls back to centre).
const focus: Record<string, string> = {
  "IMG_3671.jpg": "60% center",
  "IMG_3474.jpg": "35% center",
  "IMG_3483.jpg": "60% center",
};

export function Courses() {
  // Same cream as Intro above, so its top padding would only double the gap.
  return (
    <section id="courses" className="section bg-cream pt-0 md:pt-0">
      <div className="container-x">
        <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-2 md:items-end">
          <SplitHeading className="h2 text-sage-deep">Yoga Teacher Training in Bali</SplitHeading>
          <Reveal>
            <p className="lead max-w-md text-earth md:ml-auto md:text-right">
              Internationally accredited with Yoga Alliance — from your first step to advanced mastery.
            </p>
          </Reveal>
        </div>

        {/* Two columns at tablet width (the last card spans both), three from lg. Heights stay under the fold. */}
        <Reveal stagger={0.12} className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => {
            const next = nextBatch(c.batchGroups);
            const wide = i === courses.length - 1 && courses.length % 2 === 1;
            return (
              <Link
                key={c.slug}
                href={c.path}
                className={`group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-ink p-6 text-cream focus-tile sm:aspect-[4/3] md:p-7 lg:col-span-1 lg:aspect-auto lg:h-[min(640px,62vh)] lg:min-h-[460px] ${
                  wide ? "md:col-span-2 md:aspect-[16/9]" : "md:aspect-[4/5]"
                }`}
              >
                <Image
                  src={c.card}
                  alt=""
                  fill
                  sizes={wide ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-soft)] group-hover:scale-[1.06]"
                  style={{ objectPosition: focus[c.card.split("/").pop() ?? ""] ?? "center" }}
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10 transition-opacity duration-700 group-hover:opacity-90" />

                <div className="relative flex items-start justify-between">
                  <Image src={c.badge} alt={c.certification} width={110} height={110} className="size-14 rounded-full bg-white object-contain p-0.5" />
                  <span className="flex size-12 items-center justify-center rounded-full border border-cream/40 transition-[transform,background-color,border-color,color] duration-500 group-hover:translate-x-1 group-hover:border-cream group-hover:bg-cream group-hover:text-ink">
                    <ArrowRight className="size-5" strokeWidth={1.4} />
                  </span>
                </div>

                <div className="relative">
                  <p className="flex flex-col">
                    <span className={`flex h-[4.7rem] items-end whitespace-nowrap leading-[0.85] tracking-[-0.04em] md:h-[5.55rem] ${c.hours.length > 3 ? "text-[4rem] md:text-[4.75rem]" : "text-[5.5rem] md:text-[6.5rem]"}`}>{c.hours}</span>
                    <span className="label mt-2 text-cream/75">Hour training</span>
                  </p>
                  {/* "YTT" everywhere on the cards: "Yin Yoga TTC" reads as "Yin YTT". */}
                  <h3 className="h3 mt-4">{c.name.replace(/^[\d| ]+Hour /, "").replace(/(Yoga )?TTC$/, "YTT")}</h3>
                  {/* The badge already shows the certification, so one line of facts is enough. */}
                  <p className="label mt-3 text-cream/80 md:min-h-[2lh]">
                    {c.duration} · {c.level.replace(" to ", " – ")}
                  </p>
                  <p className="label mt-5 border-t border-cream/20 pt-4 text-cream/80">
                    {next ? `Next: ${formatRange(next.start, next.end)}` : "2027 dates coming soon"}
                  </p>
                </div>
              </Link>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
