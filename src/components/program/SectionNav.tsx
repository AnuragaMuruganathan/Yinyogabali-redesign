"use client";

import { useEffect, useRef, useState } from "react";

/** Header height while scrolled; the nav sticks right below it. */
const STICK_TOP = 72;

/**
 * Sticky in-page tabs that follow the section currently in view.
 * While stuck it sets `data-subnav-stuck` on <html>, so the site header can drop its own duplicate CTA.
 */
export function SectionNav({ items, cta }: { items: { id: string; label: string }[]; cta?: React.ReactNode }) {
  const [active, setActive] = useState(items[0]?.id);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const firstRun = useRef(true);

  // Active = the last section whose top has passed 30% of the viewport; above the first one (the hero), the first tab.
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const passed = els.filter((el) => el.getBoundingClientRect().top <= line);
      setActive((passed.at(-1) ?? els[0])?.id ?? items[0]?.id);
      const nav = navRef.current?.getBoundingClientRect();
      root.toggleAttribute("data-subnav-stuck", !!nav && nav.top <= STICK_TOP + 1 && nav.bottom > STICK_TOP);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.removeAttribute("data-subnav-stuck");
    };
  }, [items]);

  useEffect(() => {
    // Skip mount: nothing has changed yet, and the strip already starts at the first tab.
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    // Scroll only the tab strip sideways; scrollIntoView would also move the page.
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !el || list.scrollWidth <= list.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav ref={navRef} aria-label="On this page" className="sticky top-[72px] z-30 border-b border-earth/10 bg-cream">
      <div className="container-x flex items-center gap-4">
        <ul ref={listRef} className="no-scrollbar relative -mx-2 flex flex-1 gap-1 overflow-x-auto px-2 py-2.5 max-md:[mask-image:linear-gradient(to_right,transparent,#000_0.5rem,#000_calc(100%_-_2.5rem),transparent)]">
          {items.map((i) => (
            <li key={i.id} data-id={i.id}>
              <a
                href={`#${i.id}`}
                aria-current={active === i.id ? "true" : undefined}
                className={`label flex min-h-11 items-center whitespace-nowrap rounded-full px-4 transition-colors ${
                  active === i.id ? "bg-earth text-cream" : "text-earth hover:bg-sand-soft"
                }`}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        {cta && <div className="hidden shrink-0 md:block">{cta}</div>}
      </div>
    </nav>
  );
}
