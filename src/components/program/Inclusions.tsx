import {
  BedDouble,
  BookOpen,
  Clapperboard,
  Flower2,
  HeartPulse,
  Layers,
  Mountain,
  Snowflake,
  Sparkles,
  Sun,
  UtensilsCrossed,
  Waves,
  Music,
  Coffee,
  Compass,
  Home,
  type LucideIcon,
} from "lucide-react";
import { Reveal, SplitHeading } from "@/components/ui/Motion";

const ICONS: [RegExp, LucideIcon][] = [
  // Specific words first: "Movie nights" must not match the accommodation rule below.
  [/movie/i, Clapperboard],
  [/prenatal/i, Sparkles],
  [/meditation/i, Flower2],
  [/sound|nidra/i, Music],
  [/tea|cacao/i, Coffee],
  [/class|yoga/i, Sun],
  [/mat|props|kit/i, Layers],
  [/accommodation|stay|suite|nights/i, BedDouble],
  [/meal|food/i, UtensilsCrossed],
  [/wellness|massage|sauna/i, HeartPulse],
  [/book|manual/i, BookOpen],
  [/beach/i, Waves],
  [/ice/i, Snowflake],
  [/adventure/i, Mountain],
  [/cultur|exploration/i, Compass],
  [/shala/i, Home],
];

const iconFor = (label: string) => ICONS.find(([re]) => re.test(label))?.[1] ?? Sparkles;

export function Inclusions({
  id = "included",
  items,
  title = "What’s included",
  note,
}: {
  id?: string;
  items: string[];
  title?: string;
  /** One line under the grid, e.g. what isn’t included. */
  note?: string;
}) {
  return (
    <section id={id} className="section grain bg-earth text-cream">
      <div className="container-x relative z-[2]">
        <SplitHeading className="h2 mb-8 md:mb-10">{title}</SplitHeading>
        <Reveal stagger={0.04} className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-cream/12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = iconFor(item);
            return (
              <div key={item} className="flex items-center gap-4 bg-earth px-5 py-4 md:min-h-[120px] md:flex-col md:items-start md:justify-between md:gap-5 md:p-6">
                <Icon className="size-6 shrink-0 text-sand md:size-7" strokeWidth={1.2} aria-hidden="true" />
                <p className="text-xl leading-tight md:text-2xl">{item}</p>
              </div>
            );
          })}
        </Reveal>
        {note && <p className="mt-5 text-lg text-cream/85">{note}</p>}
      </div>
    </section>
  );
}
