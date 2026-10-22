# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Yin Yoga Bali
**Generated:** 2026-10-21 19:29:00
**Category:** Yoga & Stretching Guide
**Design Dials:** Variance 5/10 (Balanced / Modern) | Motion 6/10 (Standard) | Density 4/10 (Standard)

---

## Global Rules

### Color Palette (BRAND OVERRIDE — taken from the live yinyogabali.com Elementor globals)

| Token | Hex | Usage |
|-------|-----|-------|
| `cream` | `#FAF9F6` | Page background |
| `sand` | `#E8D7B6` | Warm bands (testimonials, footer) |
| `sage` | `#7A9B76` | Large display headings (≥24px only — 3:1 on cream) |
| `sage-deep` | `#577553` | Buttons / links (white text passes 4.5:1) |
| `olive` | `#A7B492` | Accents, dividers |
| `clay` | `#795643` | Small labels (brand clay #A57C65 darkened for AA) |
| `earth` | `#6B4F3D` | Body text, dark sections |
| `ink` | `#3A2C23` | Small text, maximum contrast |

### Typography (BRAND OVERRIDE)

- **Everything:** Canela Light (logo wordmark), self-hosted from `src/fonts/Canela-Light.ttf`, weight 300 only.
- **UI micro-type only:** Outfit (logo tagline "SCHOOL & WELLNESS"), uppercase, tracking 0.14em — nav, buttons, fact chips. Never used for section headings.
- **Rules:** no eyebrow/kicker labels above section headings; paragraphs ≤ ~30 words; facts as chips/bullets.

### Spacing Variables

*Density: 4/10 — Standard*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs (BRAND OVERRIDE)

- **Buttons:** pill (`rounded-full`), Outfit 13px uppercase tracking .14em, 48px min height.
  Primary `sage-deep` bg / cream text; secondary 1px `earth` border; on-photo variant cream bg / ink text.
  Hover: bg darkens + 1px lift, 200ms. Focus: 2px `clay` ring with offset.
- **Cards:** photo-first, 20px radius, no borders, natural shadow only on hover.
- **Inputs:** 52px, 14px radius, cream-on-sand or white, visible Outfit label above, `sage-deep` focus ring.
- **Sections:** `py-14 md:py-20` max, container 1320px + 20/40px gutters; gapless bento where photos sit together.


## Style Guidelines

**Style:** Organic Biophilic

**Keywords:** Nature, organic shapes, green, sustainable, rounded, flowing, wellness, earthy, natural textures

**Best For:** Wellness apps, sustainability brands, eco products, health apps, meditation, organic food brands

**Key Effects:** Rounded corners (16-24px), organic curves (border-radius variations), natural shadows, flowing SVG shapes

### Page Pattern

**Pattern Name:** Hero + Testimonials + CTA

- **Conversion Strategy:** Social proof before CTA. Use a concise set of verified testimonials with photo, name, and role. CTA after social proof. Provide previous/next and pause controls; stop rotation on focus, hover, and reduced motion; announce slide position. Previous/next buttons and keyboard controls must expose every slide without dragging.
- **CTA Placement:** Hero (sticky) + Post-testimonials
- **Section Order:** Hero > Problem statement > Solution overview > Testimonials carousel > CTA

---

## Motion

**Stagger List** (Standard) — Trigger: load or scroll | Duration: 300-450ms | Easing: `back.out(1.4)`

```js
gsap.from('.grid-item', { opacity: 0, scale: 0.92, y: 16, duration: 0.4, stagger: { each: 0.06, from: 'start', grid: 'auto' }, ease: 'back.out(1.4)' });
```

**Framework notes:** grid: 'auto' lets GSAP infer rows/columns from a CSS grid layout for a natural wave stagger; Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately

- ✅ Combine with from: 'center' for a bento-grid layout to draw the eye inward first
- ❌ Don't use back.out on dense data tables; the overshoot reads as sloppy on informational UI
- ⚡ Group DOM writes; avoid interleaving layout reads (getBoundingClientRect) between staggered tweens

---

## Anti-Patterns (Do NOT Use)

- ❌ Inconsistent styling
- ❌ Poor contrast ratios

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
