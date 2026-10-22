"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * While any of these reaches the bottom of the screen, the button steps aside:
 * the footer, price tables, and any other WhatsApp link (it would only duplicate it).
 * Sections can opt in with `data-fab-avoid`.
 */
const AVOID = 'body > footer, #dates, #packages, [data-fab-avoid], a[href^="https://wa.me/"]';

/**
 * Phones and tablets only — on desktop the header's WhatsApp link is always in view.
 * Appears once the visitor has scrolled past the first screen, so it never
 * sits on top of hero content; the header already carries a WhatsApp link there.
 */
export function WhatsAppFab() {
  const pathname = usePathname();
  const ref = useRef<HTMLAnchorElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);
  // Programme pages: the stuck section nav already carries the primary action.
  const [subnavStuck, setSubnavStuck] = useState(false);
  const shown = pastHero && !blocked && !subnavStuck;

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const mo = new MutationObserver(() => setSubnavStuck(root.hasAttribute("data-subnav-stuck")));
    mo.observe(root, { attributes: true, attributeFilter: ["data-subnav-stuck"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const hits = new Set<Element>();
    // The root is the bottom fifth of the viewport, where the button sits.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? hits.add(e.target) : hits.delete(e.target)));
        setBlocked(hits.size > 0);
      },
      { rootMargin: "-80% 0px 0px 0px" },
    );
    // Wait a frame so the new route's content is in the DOM.
    const id = requestAnimationFrame(() => {
      document.querySelectorAll(AVOID).forEach((el) => {
        if (el !== ref.current && !el.closest("header, #mobile-menu")) io.observe(el);
      });
    });
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
    };
  }, [pathname]);

  return (
    <a
      ref={ref}
      id="whatsapp-fab"
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      style={{ marginBottom: "env(safe-area-inset-bottom)", marginRight: "env(safe-area-inset-right)" }}
      className={`fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-sage-deep text-cream shadow-[0_12px_30px_-8px_rgba(58,44,35,0.5)] ring-2 ring-cream transition-[opacity,translate,scale] duration-300 hover:scale-105 md:bottom-7 md:right-7 md:size-14 lg:hidden ${
        shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <WhatsAppIcon className="size-6 md:size-7" />
    </a>
  );
}
