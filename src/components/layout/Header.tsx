"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Plus, Minus } from "lucide-react";
import { nav, site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsappUrl } from "@/lib/whatsapp";
import { getLenis } from "./SmoothScroll";

/** Routes that open with a full-bleed photo, where the header starts transparent. */
const PHOTO_HERO = new Set([
  "/",
  "/100-hour-yin-yoga-teacher-training-in-bali/",
  "/200-hour-yin-yang-yoga-teacher-training-in-bali/",
  "/300-hour-yin-yang-yoga-teacher-training-in-bali/",
  "/8-day-yoga-mindfulness-retreat/",
  "/transformational-womens-yoga-retreat-in-bali/",
  "/about-yin-yoga-bali/",
  "/meet-the-team/",
  "/testimonials/",
  "/faqs/",
  "/contact-us/",
  "/blog/",
  "/yoga-teacher-training-registration-form/",
  "/payment-terms-refund-policy/",
  "/payment/",
]);

const normalise = (p: string) => (p.endsWith("/") ? p : `${p}/`);
const menuId = (label: string) => `menu-${label.toLowerCase()}`;

/** Page content the open mobile menu covers; made inert so focus and screen readers stay in the menu. */
const behindMenu = () => [document.getElementById("main"), document.querySelector("body > footer"), document.getElementById("whatsapp-fab")];

export function Header({ programPaths = {} }: { programPaths?: Record<string, string> }) {
  const pathname = normalise(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overPhoto = PHOTO_HERO.has(pathname) && !scrolled && !mobile;
  // On a programme page, Apply opens the form with that programme already selected.
  const program = programPaths[pathname];
  const applyHref = program ? `${site.applyPath}?course=${program}` : site.applyPath;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (state reset during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const lenis = getLenis();
    if (mobile) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    behindMenu().forEach((el) => el?.toggleAttribute("inert", mobile));
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Hand focus back to whatever opened the panel, so it isn't lost on a hidden element.
      const trigger = (document.activeElement as HTMLElement | null)?.closest("[data-dropdown]")?.querySelector("button");
      setOpen(null);
      trigger?.focus();
      if (mobile) {
        setMobile(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    {/* Shrinks 88 → 72px by sliding up 16px (inner row back down 8px) — transforms only, no layout per frame. */}
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color,translate] duration-500 ${
        overPhoto ? "text-cream" : "bg-cream text-ink shadow-[0_1px_0_rgba(107,79,61,0.12)]"
      } ${scrolled ? "-translate-y-4" : ""}`}
    >
      {overPhoto && <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 to-transparent" />}
      <div className={`container-x flex h-[88px] items-center justify-between gap-6 transition-[translate] duration-500 ${scrolled ? "translate-y-2" : ""}`}>
        <Link href="/" aria-label={`${site.name} — home`} className="relative z-10 shrink-0">
          <Image
            src="/images/brand/yoga-logo-120px.png"
            alt={site.legalName}
            width={399}
            height={121}
            priority
            className={`h-12 w-auto transition-[filter] duration-500 md:h-14 ${overPhoto ? "brightness-0 invert" : "contrast-125 saturate-125"}`}
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li
                key={item.label}
                className="relative"
                data-dropdown={item.children ? "" : undefined}
                onMouseEnter={() => item.children && setOpen(item.label)}
                onMouseLeave={() => setOpen(null)}
                onBlur={(e) => {
                  if (item.children && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
                }}
              >
                {item.children ? (
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-controls={menuId(item.label)}
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    className={`label flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] transition-opacity xl:px-4 xl:text-[0.875rem] hover:opacity-100 ${isActive(item.href) ? "opacity-100" : "opacity-80"}`}
                  >
                    {item.label}
                    <ChevronDown aria-hidden="true" className={`size-3.5 transition-transform duration-300 ${open === item.label ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`label flex min-h-11 items-center rounded-full px-3 text-[0.8125rem] transition-opacity xl:px-4 xl:text-[0.875rem] hover:opacity-100 ${isActive(item.href) ? "opacity-100" : "opacity-80"}`}
                  >
                    {item.label}
                  </Link>
                )}
                {item.children && (
                  <div
                    id={menuId(item.label)}
                    className={`absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-3 transition-[opacity,translate,visibility] ease-[var(--ease-soft)] ${
                      open === item.label ? "visible translate-y-0 opacity-100 duration-300" : "invisible translate-y-1.5 opacity-0 duration-150"
                    }`}
                  >
                    <ul className="overflow-hidden rounded-2xl bg-cream p-2 text-ink shadow-[0_24px_60px_-20px_rgba(58,44,35,0.35)] ring-1 ring-earth/10">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            className="flex flex-col gap-1 rounded-xl px-4 py-3 transition-colors hover:bg-sand-soft focus-visible:bg-sand-soft aria-[current=page]:text-sage-deep"
                          >
                            <span className="text-xl leading-tight">{c.label}</span>
                            {c.note && <span className="label text-[0.68rem] text-clay">{c.note}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-2">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className={`hidden size-11 items-center justify-center rounded-full border transition-colors sm:flex ${
              overPhoto ? "border-cream/40 hover:bg-cream hover:text-ink" : "border-earth/25 hover:bg-earth hover:text-cream"
            }`}
          >
            <WhatsAppIcon className="size-5" />
          </a>
          {/* On phones a compact pill, so booking is one tap from any scroll position. From md it steps
              aside while a programme page's sticky section nav (which carries its own Apply) is stuck. */}
          <Link
            href={applyHref}
            className={`label inline-flex min-h-11 items-center rounded-full px-4 transition-colors sm:px-5 md:[html[data-subnav-stuck]_&]:hidden ${
              overPhoto ? "bg-cream text-ink hover:bg-white" : "bg-sage-deep text-cream hover:bg-sage-dark"
            }`}
          >
            Apply<span className="max-sm:hidden">&nbsp;Now</span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMobile((v) => !v)}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label={mobile ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center rounded-full lg:hidden"
          >
            {mobile ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

    </header>
    {/* Sibling of <header>: its transform would otherwise trap this fixed panel. */}
    <MobileMenu open={mobile} pathname={pathname} applyHref={applyHref} />
    </>
  );
}

function MobileMenu({ open, pathname, applyHref }: { open: boolean; pathname: string; applyHref: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) ref.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [open]);

  return (
    // Not aria-modal: the close toggle lives in the header above the panel and must stay reachable.
    // The page behind is made inert instead (see Header).
    <div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-label="Menu"
      inert={!open}
      className={`fixed inset-0 z-[45] overflow-y-auto overscroll-contain bg-cream pt-[88px] text-ink transition-[clip-path,visibility] lg:hidden ${
        open
          ? "visible [clip-path:inset(0_0_0%_0)] duration-[600ms] ease-[var(--ease-soft)]"
          : "invisible [clip-path:inset(0_0_100%_0)] duration-[350ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
      }`}
    >
      <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-4">
        <ul className="divide-y divide-earth/10 border-b border-earth/10">
          {nav.map((item, i) => (
            <li
              key={item.label}
              style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
              className={`transition-[opacity,translate] duration-500 ease-[var(--ease-soft)] ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              {item.children ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left text-[2rem] leading-none"
                    aria-expanded={expanded === item.label}
                    aria-controls={`mobile-${menuId(item.label)}`}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    {expanded === item.label ? <Minus aria-hidden="true" className="size-5" strokeWidth={1.4} /> : <Plus aria-hidden="true" className="size-5" strokeWidth={1.4} />}
                  </button>
                  {/* 0fr → 1fr rows: animates to the content's height without measuring it. */}
                  <div
                    id={`mobile-${menuId(item.label)}`}
                    className={`grid transition-[grid-template-rows,opacity,visibility] duration-[350ms] ease-[var(--ease-soft)] ${
                      expanded === item.label ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <ul className="min-h-0 overflow-hidden">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            className="flex flex-col gap-1 py-2.5 pl-1 last:pb-5"
                          >
                            <span className={`text-xl ${pathname === c.href ? "text-sage-deep" : ""}`}>{c.label}</span>
                            {c.note && <span className="label text-[0.68rem] text-clay">{c.note}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block py-4 text-[2rem] leading-none ${pathname === item.href ? "text-sage-deep" : ""}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid gap-3 pt-8 min-[440px]:grid-cols-2">
          <Link href={applyHref} className="label flex min-h-12 items-center justify-center rounded-full bg-sage-deep text-cream">
            Apply Now
          </Link>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="label flex min-h-12 items-center justify-center gap-2 rounded-full border border-earth/70">
            <WhatsAppIcon className="size-4" /> Ask on WhatsApp
          </a>
        </div>
      </nav>
    </div>
  );
}
