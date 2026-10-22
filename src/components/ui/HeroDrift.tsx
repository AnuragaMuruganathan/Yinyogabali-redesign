"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Slow settle-in zoom on load, then a gentle parallax as the hero scrolls away. */
export function HeroDrift({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(ref.current, { scale: 1.14 }, { scale: 1.04, duration: 2.6, ease: "expo.out" });
        gsap.to(ref.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: ref.current!.parentElement, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="absolute inset-0 will-change-transform">
      {children}
    </div>
  );
}
