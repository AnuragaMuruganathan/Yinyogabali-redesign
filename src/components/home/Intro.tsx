import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ClipReveal, Reveal, SplitHeading } from "@/components/ui/Motion";

const proof = [
  { value: "200 · 300", label: "Yoga Alliance RYS" },
  { value: "YACEP", label: "Continuing education" },
  ...site.stats.slice(1).map((s) => ({ value: `${s.value}${s.suffix}`, label: s.label })),
];

export function Intro() {
  return (
    <section className="section">
      <div className="container-x grid gap-3 lg:grid-cols-12">
        <div className="order-2 grid h-[420px] grid-cols-2 grid-rows-2 gap-3 sm:h-[560px] lg:order-1 lg:col-span-7 lg:h-auto lg:min-h-[600px]">
          <ClipReveal className="relative row-span-2 overflow-hidden rounded-[var(--radius-card)]">
            <Image src="/images/courses/DSC_6327.jpg" alt="A student moving through cat pose in the open-air shala" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover object-[60%_center]" />
          </ClipReveal>
          <ClipReveal className="relative overflow-hidden rounded-[var(--radius-card)]">
            <Image src="/images/home/Yin_Yoga_Bali_Hero_01.jpg" alt="A student resting in a Yin twist" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
          </ClipReveal>
          <ClipReveal className="relative overflow-hidden rounded-[var(--radius-card)]">
            <Image src="/images/gallery/Yin_Yoga_Gallery_06.jpg" alt="A seated side stretch with props" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
          </ClipReveal>
        </div>

        <div className="order-1 flex flex-col justify-between gap-10 rounded-[var(--radius-card)] bg-sand-soft p-7 md:p-12 lg:order-2 lg:col-span-5">
          <div>
            <SplitHeading className="h2 text-sage-deep">Where tradition meets transformation</SplitHeading>
            <Reveal>
              <p className="lead mt-6 text-earth">
                A traditional school certified by Yoga Alliance, USA — sharing the timeless wisdom of yoga with a personal, heartfelt approach.
              </p>
            </Reveal>
          </div>
          <Reveal stagger={0.08} className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-earth/10">
            {proof.map((p) => (
              <div key={p.label} className="flex flex-col gap-2 bg-sand-soft p-5">
                <span className="whitespace-nowrap text-[1.6rem] leading-none text-ink sm:text-[2rem]">{p.value}</span>
                <span className="label text-clay">{p.label}</span>
              </div>
            ))}
          </Reveal>
          <div className="flex flex-wrap gap-3">
            <Button href="/about-yin-yoga-bali/">Our Story</Button>
            <Button href="/meet-the-team/" variant="outline" icon={false}>
              Meet the Teachers
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
