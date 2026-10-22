import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { CountUp, SplitHeading } from "@/components/ui/Motion";
import { HeroDrift } from "@/components/ui/HeroDrift";
import { Slideshow } from "@/components/ui/Slideshow";

// Wide shala shots with no phones or busy prints in the foreground.
const images = ["/images/courses/IMG_2547.jpg", "/images/courses/IMG_3176.jpg", "/images/courses/IMG_3307-2.jpg"];

export function HomeHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-cream">
      <HeroDrift>
        <Slideshow images={images} />
      </HeroDrift>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/35" />

      <div className="container-x relative pb-8 pt-40 md:pb-10">
        <SplitHeading as="h1" immediate delay={0.15} className="display max-w-[12ch]">
          Yoga School in&nbsp;Bali
        </SplitHeading>
        {/* Badges sit under the buttons until lg, where there is room beside them. */}
        <div className="mt-6 flex flex-col gap-6 md:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-xl animate-[fadeUp_1.2s_var(--ease-soft)_0.6s_both]">
            <p className="lead text-cream/85">Yoga Alliance certified Yin &amp; Yang teacher trainings, where tradition meets transformation.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={site.applyPath} variant="light" className="w-full sm:w-auto">
                Book Your Training
              </Button>
              <Button href="#courses" variant="ghost-light" icon={false} className="w-full sm:w-auto">
                Explore Courses
              </Button>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3 animate-[fadeUp_1.2s_var(--ease-soft)_0.8s_both]">
            {site.badges.map((b) => (
              <Image key={b.src} src={b.src} alt={b.alt} width={110} height={110} className="size-12 rounded-full bg-white object-contain p-0.5 lg:size-16" />
            ))}
          </div>
        </div>

        {/* Labels stay under the numbers until lg; justify-between keeps the right edge flush with the rule. */}
        <dl className="mt-10 flex justify-between gap-x-4 border-t border-cream/20 pt-6 md:mt-14">
          {site.stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-4">
              <dt className="label order-2 text-[0.68rem] text-cream/70 md:text-xs">{s.label}</dt>
              <dd className="order-1 text-4xl leading-none tabular-nums md:text-5xl lg:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
