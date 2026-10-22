import { videos } from "@/content/site";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { Reveal, SplitHeading } from "@/components/ui/Motion";

export function WhyYin() {
  return (
    <section className="section grain bg-earth text-cream">
      <div className="container-x relative z-[2]">
        <div className="mb-8 grid gap-4 md:mb-10 md:grid-cols-2 md:items-end">
          <SplitHeading className="h2">Why Yin Yoga?</SplitHeading>
          <Reveal>
            <p className="lead max-w-md text-cream/80 md:ml-auto md:text-right">
              Slow, deep and still — a practice that reaches fascia, joints and the nervous system.
            </p>
          </Reveal>
        </div>
        <Reveal stagger={0.1} className="grid gap-x-3 gap-y-8 sm:grid-cols-2">
          {videos.map((v, i) => (
            <LiteYouTube key={v.id} id={v.id} title={v.title} large={i === 0} sizes="(min-width: 640px) 50vw, 100vw" />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
