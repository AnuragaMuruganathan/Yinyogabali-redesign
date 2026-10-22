"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { Testimonial } from "@/content/people";
import { useReducedMotion } from "./useReducedMotion";

const INTERVAL = 7000;

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  // The outgoing photo stays underneath while the new one fades in over it.
  const [prev, setPrev] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const quote = useRef<HTMLElement>(null);

  const go = (i: number) => {
    if (i === index) return;
    setPrev(index);
    setIndex(i);
  };

  useEffect(() => {
    if (hovered || reduce) return;
    const t = setTimeout(() => {
      setPrev(index);
      setIndex((index + 1) % items.length);
    }, INTERVAL);
    return () => clearTimeout(t);
  }, [index, hovered, reduce, items.length]);

  useGSAP(
    () => {
      // Nothing to animate on first paint, or when the visitor prefers less motion.
      if (prev === null || !window.matchMedia(MOTION_OK).matches) return;
      gsap.fromTo(photo.current, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.8, ease: "expo.out" });
      gsap.fromTo(quote.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "expo.out" });
    },
    { dependencies: [index], scope: root },
  );

  const item = items[index];
  const before = prev !== null && prev !== index ? items[prev] : null;

  return (
    <div
      ref={root}
      className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Student testimonials"
    >
      <div className="relative aspect-square w-full max-w-[340px] md:col-span-4 md:max-w-[360px]">
        {before && (
          <div key={before.name} className="absolute inset-0 overflow-hidden rounded-[2rem]">
            <Image src={before.photo} alt="" fill sizes="(min-width: 768px) 40vw, 380px" className="object-cover object-top" />
          </div>
        )}
        <div key={item.name} ref={photo} className="absolute inset-0 overflow-hidden rounded-[2rem]">
          <Image src={item.photo} alt={`${item.name}, ${item.course}`} fill sizes="(min-width: 768px) 40vw, 380px" className="object-cover object-top" />
        </div>
        {/* Smaller below lg so it doesn't cover the shrunken photo at tablet width. */}
        <span aria-hidden="true" className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-sage-deep text-cream lg:right-4 lg:top-4 lg:size-16">
          <svg viewBox="0 0 24 24" className="size-5 lg:size-7" fill="currentColor" aria-hidden="true"><path d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6.5A1.5 1.5 0 0 1 8 8.5V7Zm11 0h-4a3 3 0 0 0-3 3v7h7v-7h-3.5A1.5 1.5 0 0 1 19 8.5V7Z"/></svg>
        </span>
      </div>

      <div className="md:col-span-8">
        <div aria-live={hovered ? "polite" : "off"} className="min-h-[13rem] md:min-h-[15rem]">
          <figure key={item.name} ref={quote} aria-roledescription="slide" aria-label={`${index + 1} of ${items.length}`}>
            <blockquote className="text-[1.75rem] leading-[1.2] text-ink md:text-[2.5rem]">{item.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="text-2xl">{item.name}</span>
              <span className="label text-clay">{item.course}</span>
            </figcaption>
          </figure>
        </div>

        {/* The progress dashes double as the only controls: 44px tall hit areas around a hairline. */}
        <div className="mt-6 -ml-1 flex" role="group" aria-label="Choose a testimonial">
          {items.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Testimonial ${i + 1}: ${t.name}`}
              aria-current={i === index || undefined}
              className="group/dash flex h-11 items-center px-1"
            >
              <span
                className={`h-0.5 rounded-full transition-[width,background-color] duration-500 ${
                  i === index ? "w-10 bg-earth" : "w-5 bg-earth/25 group-hover/dash:bg-earth/60"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
