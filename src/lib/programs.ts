import { courses } from "@/content/courses";
import { retreats } from "@/content/retreats";
import { formatPrice, formatRange, isUpcoming } from "./dates";

export type ProgramOption = {
  id: string;
  label: string;
  /** Room types for trainings, packages for retreats. */
  rooms: string[];
  roomLabel: string;
  dates: { start: string; end: string }[];
};

const courseRooms = ["Private room", "Twin shared room"];

/** Every bookable programme, split so 50h and 100h appear separately. */
export const programs: ProgramOption[] = [
  ...courses.flatMap((c) =>
    c.batchGroups.map((g, i) => ({
      id: c.batchGroups.length > 1 ? `${c.slug}:${i}` : c.slug,
      label: g.label,
      rooms: courseRooms,
      roomLabel: "Room type",
      dates: g.batches.map(({ start, end }) => ({ start, end })),
    })),
  ),
  ...retreats.map((r) => ({
    id: r.slug,
    label: r.name,
    rooms: r.packages.map((p) => `${p.name} (${formatPrice(p.price, r.currency)})`),
    roomLabel: "Package",
    dates: r.dates,
  })),
];

export const upcomingDates = (p: ProgramOption) =>
  p.dates.filter((d) => isUpcoming(d.start)).map((d) => ({ value: d.start, label: formatRange(d.start, d.end) }));

/** Page slugs people may paste instead of programme ids, e.g. "8-day-yoga-mindfulness-retreat" → "mindfulness". */
const slugByPath = new Map([...courses, ...retreats].map((x) => [x.path.replaceAll("/", ""), x.slug]));

/** Resolve `?course=…&date=…` (as linked from course pages) to a programme id. */
export function resolveProgram(course?: string | null, date?: string | null): string {
  const fallback = programs.find((p) => p.id === "200-hour")!.id;
  if (!course) return fallback;
  const id = slugByPath.get(course.replaceAll("/", "")) ?? course;
  const matches = programs.filter((p) => p.id === id || p.id.startsWith(`${id}:`));
  if (!matches.length) return fallback;
  return (date && matches.find((p) => p.dates.some((d) => d.start === date))?.id) || matches[0].id;
}
