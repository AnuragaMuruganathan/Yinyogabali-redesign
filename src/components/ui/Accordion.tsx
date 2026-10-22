"use client";

import { useEffect, useId, useState } from "react";
import { Plus } from "lucide-react";

type Item = { q: string; a: React.ReactNode };

/** URL-safe id from a question, so answers can be linked to (#what-style-of-yoga…). */
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 64)
    .replace(/^-+|-+$/g, "");

export function Accordion({
  items,
  defaultOpen = 0,
  tone = "light",
}: {
  items: Item[];
  defaultOpen?: number | null;
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  const line = tone === "dark" ? "border-cream/15" : "border-earth/15";

  // Open the item named in the URL hash, on load and when an in-page link changes it.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const sync = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const i = hash ? items.findIndex((it) => slugify(it.q) === hash) : -1;
      if (i === -1) return;
      setOpen(i);
      // Re-align once the previously open answer has finished collapsing.
      clearTimeout(t);
      t = setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }), 550);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", sync);
    };
  }, [items]);

  function toggle(i: number) {
    const next = open === i ? null : i;
    setOpen(next);
    const slug = slugify(items[i].q);
    if (next !== null) window.history.replaceState(null, "", `#${slug}`);
    else if (window.location.hash === `#${slug}`) window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  return (
    <div className={`border-t ${line}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={item.q} id={slugify(item.q)} className={`border-b ${line}`}>
            <h3 className="text-[1.35rem] text-pretty md:text-[1.6rem]">
              <button
                type="button"
                id={`${id}-t`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p`}
                onClick={() => toggle(i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left leading-tight"
              >
                <span className="transition-colors group-hover:text-sage-deep">{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,color,border-color] duration-500 ease-[var(--ease-soft)] ${
                    isOpen ? "rotate-45 border-sage-deep bg-sage-deep text-cream" : tone === "dark" ? "border-cream/30" : "border-earth/25"
                  }`}
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            {/* Always in the DOM; 0fr → 1fr animates the real height. Visibility flips after the collapse. */}
            <div
              id={`${id}-p`}
              role="region"
              aria-labelledby={`${id}-t`}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-[450ms] ease-[var(--ease-soft)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="max-w-2xl pb-6 pr-4 text-lg leading-relaxed md:pr-14">{item.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
