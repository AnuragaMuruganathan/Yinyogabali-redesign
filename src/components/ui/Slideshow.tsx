"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const FADE = 1800;

/**
 * Cross-fading background photos. The first image is the LCP candidate and loads with priority.
 * Only the current, next and outgoing slides are mounted, so later photos download one at a time.
 * Plays through once and settles back on the first photo (WCAG 2.2.2: no endless motion without a pause control).
 */
export function Slideshow({ images, interval = 6000, position = "center" }: { images: string[]; interval?: number; position?: string }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const n = images.length;

  useEffect(() => {
    if (reduce || n < 2 || step >= n) return;
    const t = setTimeout(() => {
      setPrev(index);
      setIndex((index + 1) % n);
      setStep((s) => s + 1);
    }, interval);
    return () => clearTimeout(t);
  }, [index, step, n, interval, reduce]);

  // Unmount the outgoing slide once it has faded out.
  useEffect(() => {
    if (prev === null) return;
    const t = setTimeout(() => setPrev(null), FADE);
    return () => clearTimeout(t);
  }, [prev]);

  const next = step < n ? (index + 1) % n : -1;

  return (
    <div className="absolute inset-0">
      {images.map((src, i) =>
        i === index || i === prev || (i === next && !reduce) ? (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="100vw"
            priority={i === 0}
            loading={i === 0 ? undefined : "lazy"}
            className={`object-cover transition-opacity duration-[1800ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
            style={{ objectPosition: position }}
          />
        ) : null,
      )}
    </div>
  );
}
