"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/Motion";

/** Daily timetable: a vertical line draws down as each time slot rises in. */
export function Schedule({
  id = "schedule",
  items,
  image,
  title = "A day at the shala",
  note = "The order of classes may change depending on the day.",
}: {
  id?: string;
  title?: string;
  items: { time: string; activity: string }[];
  image: string;
  note?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-line]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-list]", start: "top 70%", end: "bottom 60%", scrub: true } },
        );
        gsap.utils.toArray<HTMLElement>("[data-slot]").forEach((el) => {
          gsap.from(el, { autoAlpha: 0.15, x: 16, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 75%", once: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id={id} ref={ref} className="section">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-40">
            <SplitHeading className="h2 text-sage-deep">{title}</SplitHeading>
            <p className="mt-4 text-lg text-earth">{note}</p>
            <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] lg:block">
              {/* A 4:3 photo cropped to a 4:5 box renders ~1.7× the column width (≈830px at the 1360px container). */}
              <Image src={image} alt="" fill sizes="(min-width: 1360px) 830px, 60vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="relative lg:col-span-7" data-list>
          <span aria-hidden="true" className="absolute bottom-6 left-[5.25rem] top-6 w-px bg-earth/15 md:left-[7.25rem]" />
          <span aria-hidden="true" data-line className="absolute bottom-6 left-[5.25rem] top-6 w-px origin-top bg-sage-deep md:left-[7.25rem]" />
          <ol>
            {items.map((s) => (
              <li key={s.time} data-slot className="relative grid grid-cols-[4.5rem_1fr] items-baseline gap-6 border-b border-earth/10 py-5 md:grid-cols-[6rem_1fr] md:gap-10 md:py-6">
                <span className="label text-[0.85rem] tabular-nums text-clay">{s.time}</span>
                <span aria-hidden="true" className="absolute left-[5.25rem] top-[2.15rem] md:top-[2.6rem] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage-deep ring-4 ring-cream md:left-[7.25rem]" />
                <span className="pl-4 text-[1.5rem] leading-tight text-ink md:text-[1.85rem]">{s.activity}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
