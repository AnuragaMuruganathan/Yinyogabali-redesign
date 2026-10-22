"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/components/ui/useReducedMotion";

/** Previous/next buttons for a horizontal scroller, for mouse users who can't swipe. */
export function RailButtons({ target, label, className = "" }: { target: string; label: string; className?: string }) {
  const [edge, setEdge] = useState({ start: true, end: false });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target]);

  function scroll(dir: 1 | -1) {
    const el = document.getElementById(target);
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: reduce ? "auto" : "smooth" });
  }

  const btn =
    "flex size-12 items-center justify-center rounded-full border border-earth/70 transition-colors hover:bg-earth hover:text-cream disabled:pointer-events-none disabled:opacity-40";
  return (
    <div className={`flex gap-3 ${className}`}>
      <button type="button" aria-controls={target} aria-label={`Previous ${label}`} disabled={edge.start} onClick={() => scroll(-1)} className={btn}>
        <ArrowLeft className="size-4" strokeWidth={1.5} />
      </button>
      <button type="button" aria-controls={target} aria-label={`Next ${label}`} disabled={edge.end} onClick={() => scroll(1)} className={btn}>
        <ArrowRight className="size-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}
