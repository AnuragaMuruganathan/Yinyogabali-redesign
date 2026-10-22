"use client";

import { useRef, useSyncExternalStore, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

const noop = () => () => {};

/**
 * True while hydrating server HTML, false when mounted by client navigation.
 * Server-painted content already in view is left alone: hiding it to animate
 * it back in would make it flash.
 */
function useServerPainted() {
  return useSyncExternalStore(
    noop,
    () => false,
    () => true,
  );
}

const inView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children one after another instead of the wrapper. */
  stagger?: number;
  y?: number;
  delay?: number;
  id?: string;
};

/** Fade-and-rise on scroll. */
export function Reveal({ children, as: Tag = "div", className, stagger, y = 36, delay = 0, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const painted = useServerPainted();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = ref.current!;
        if (painted && inView(el)) return;
        const targets = stagger ? Array.from(el.children) : el;
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          duration: 1.1,
          delay,
          ease: "expo.out",
          stagger: stagger ?? 0,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}

/**
 * Heading that rises line by line from behind a mask as it scrolls in.
 * `immediate` (page heroes) uses a CSS rise instead, so the H1 is in its start
 * state from first paint rather than shown, hidden by JS, then animated.
 */
export function SplitHeading({
  children,
  as: Tag = "h2",
  className,
  immediate = false,
  delay = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  immediate?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const painted = useServerPainted();
  useGSAP(
    () => {
      if (immediate) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (painted && inView(ref.current!)) return;
        const split = SplitText.create(ref.current!, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.2,
              delay,
              ease: "expo.out",
              stagger: 0.09,
              scrollTrigger: { trigger: ref.current!, start: "top 90%", once: true },
            }),
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  if (immediate) {
    return (
      <Tag className={`animate-[fadeUp_1.2s_var(--ease-soft)_both] ${className ?? ""}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
        {children}
      </Tag>
    );
  }
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Wraps an absolutely-positioned image and drifts it while the section scrolls. */
export function Parallax({ children, className = "", amount = 12 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current!.firstElementChild,
          { yPercent: -amount / 2, scale: 1.12 },
          {
            yPercent: amount / 2,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: ref.current!, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}

/** Image container that opens with a clip-path wipe. */
export function ClipReveal({ children, className = "", from = "bottom" }: { children: ReactNode; className?: string; from?: "bottom" | "left" }) {
  const ref = useRef<HTMLDivElement>(null);
  const painted = useServerPainted();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (painted && inView(ref.current!)) return;
        gsap.fromTo(
          ref.current!,
          { clipPath: from === "bottom" ? "inset(100% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: ref.current!, start: "top 85%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Counts up as it scrolls in. Screen readers only ever get the final value. */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const painted = useServerPainted();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Already on screen at load (hero stats): keep the final number rather than resetting it to 0.
        if (painted && inView(ref.current!)) return;
        const el = ref.current!;
        const obj = { n: 0 };
        // Start from 0 while still off screen, so the final number never shows and then resets.
        el.textContent = `0${suffix}`;
        gsap.to(obj, {
          n: value,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.n)}${suffix}`;
          },
        });
        return () => {
          el.textContent = `${value}${suffix}`;
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">{`${value}${suffix}`}</span>
      <span className="sr-only">{`${value}${suffix}`}</span>
    </span>
  );
}

export { ScrollTrigger };
