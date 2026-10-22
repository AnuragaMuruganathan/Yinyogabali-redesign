import Image from "next/image";
import { testimonials } from "@/content/people";
import { videos } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { Reveal, SplitHeading } from "@/components/ui/Motion";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Testimonials",
  description: "Student stories and reviews from Yin Yoga Bali teacher trainings.",
  path: "/testimonials/",
  image: "/images/courses/IMG_3673.jpg",
});

export default function TestimonialsPage() {
  const stories = videos.find((v) => v.id === "fiOVe2TabmM")!;
  const others = videos.filter((v) => v.id !== stories.id);
  return (
    <>
      <PageHero image="/images/courses/IMG_3673.jpg" title="Student stories" lead="In their own words — what it feels like to train with us in Bali." />

      <section className="section">
        <Reveal stagger={0.1} className="container-x grid gap-3 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-sand-soft">
              <div className="relative aspect-[4/3]">
                <Image src={t.photo} alt={`${t.name}, ${t.course}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
              </div>
              <blockquote className="flex-1 p-7 text-[1.6rem] leading-[1.25] text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-3 border-t border-earth/10 px-7 py-5">
                <span className="text-2xl">{t.name}</span>
                <span className="label text-clay">{t.course}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      <section className="section grain bg-earth text-cream">
        <div className="container-x relative z-[2]">
          <SplitHeading className="h2 mb-8 md:mb-10">Watch &amp; Learn</SplitHeading>
          <Reveal stagger={0.1} className="grid gap-x-3 gap-y-8 sm:grid-cols-2">
            {[stories, ...others].map((v, i) => (
              <LiteYouTube key={v.id} id={v.id} title={v.title} large={i === 0} sizes="(min-width: 640px) 50vw, 100vw" />
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title="Write your own story in Bali" image="/images/courses/IMG_2547.jpg" />
    </>
  );
}
