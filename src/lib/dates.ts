import type { Batch, BatchGroup } from "@/content/courses";

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Makassar", ...opts }).format(new Date(`${iso}T00:00:00+08:00`));

/** Today's date in Bali (WITA), as YYYY-MM-DD. */
export function todayInBali(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Makassar" }).format(new Date());
}

export const isUpcoming = (start: string, today = todayInBali()) => start >= today;

export function upcomingBatches(groups: BatchGroup[]) {
  const today = todayInBali();
  return groups
    .map((g) => ({ ...g, batches: g.batches.filter((b) => isUpcoming(b.start, today)) }))
    .filter((g) => g.batches.length);
}

export function nextBatch(groups: BatchGroup[]): Batch | undefined {
  return upcomingBatches(groups)
    .flatMap((g) => g.batches)
    .sort((a, b) => a.start.localeCompare(b.start))[0];
}

/** "21 Oct – 10 Nov 2026" */
export function formatRange(start: string, end: string) {
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  const sameMonth = sameYear && start.slice(5, 7) === end.slice(5, 7);
  const from = fmt(start, sameMonth ? { day: "numeric" } : sameYear ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" });
  return `${from} – ${fmt(end, { day: "numeric", month: "short", year: "numeric" })}`;
}

export const formatShort = (iso: string) => fmt(iso, { day: "numeric", month: "short", year: "numeric" });

const money = new Map<string, Intl.NumberFormat>();

/** 3200, "EUR" → "€3,200". Whole units only: no fees here have cents. */
export function formatPrice(n: number, currency: "USD" | "EUR") {
  let f = money.get(currency);
  if (!f) money.set(currency, (f = new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 0, maximumFractionDigits: 0 })));
  return f.format(n);
}

export const usd = (n: number) => formatPrice(n, "USD");
