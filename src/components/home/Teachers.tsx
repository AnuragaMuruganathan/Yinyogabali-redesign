import Image from "next/image";
import { teachers } from "@/content/people";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Reveal, SplitHeading } from "@/components/ui/Motion";
import { RailButtons } from "./RailButtons";

export function Teachers() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <SplitHeading className="h2 text-sage-deep">Our Lead Teachers</SplitHeading>
          <div className="flex flex-wrap items-center gap-3">
            {/* The rail only scrolls below lg; from lg all five cards fit. */}
            <RailButtons target="teacher-rail" label="teacher" className="lg:hidden" />
            <Button href="/meet-the-team/" variant="outline">
              Read About Teachers
            </Button>
          </div>
        </div>
      </div>
      <Reveal
        id="teacher-rail"
        stagger={0.08}
        className="container-x no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto md:scroll-px-10 lg:grid lg:grid-cols-5 lg:overflow-visible"
      >
        {teachers.map((t) => (
          <article key={t.name} className="group relative aspect-[3/4] w-[72vw] shrink-0 snap-start overflow-hidden rounded-[var(--radius-card)] bg-sand sm:w-[42vw] lg:w-auto">
            <Image
              src={t.photo}
              alt={`${t.name}, ${t.role}`}
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 42vw, 72vw"
              className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-soft)] group-hover:scale-[1.06]"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent" />
            <a
              href={`https://www.instagram.com/${t.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.name} on Instagram (@${t.instagram})`}
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-ink/65 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink"
            >
              <InstagramIcon className="size-5" />
            </a>
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <h3 className="text-[2rem] leading-none">{t.name}</h3>
              <p className="label mt-2 min-h-[2.6em] text-cream/75">{t.role}</p>
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
