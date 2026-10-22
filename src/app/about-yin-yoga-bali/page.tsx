import Image from "next/image";
import { site, values } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ClipReveal, CountUp, Reveal, SplitHeading } from "@/components/ui/Motion";
import { Teachers } from "@/components/home/Teachers";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description: "Yin Yoga Bali School blends movement with stillness — training mindful, confident yoga teachers in small, supportive groups.",
  path: "/about-yin-yoga-bali/",
  image: "/images/courses/IMG_2547.jpg",
});

const valueText: Record<(typeof values)[number], string> = {
  Authenticity: "Traditional teachings, honestly shared.",
  Professionalism: "Expert faculty and a structured curriculum.",
  Transformation: "Change that begins in stillness.",
  Community: "Small groups and lifelong connections.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero image="/images/courses/IMG_2547.jpg" title="About Yin Yoga Bali" lead={site.tagline} />

      <section className="section">
        <div className="container-x grid gap-3 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 rounded-[var(--radius-card)] bg-sand-soft p-7 md:p-12 lg:col-span-6">
            <SplitHeading className="h2 text-sage-deep">Where movement meets stillness</SplitHeading>
            <Reveal className="space-y-5">
              <p className="lead">We see yoga as deep self-exploration — far beyond the postures.</p>
              <p className="text-lg">True change happens in the quiet moments of stillness. Our trainings transform the mind as much as the body.</p>
            </Reveal>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-earth/10">
              {site.stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-2 bg-sand-soft p-4 md:p-5">
                  <dt className="label order-2 text-clay">{s.label}</dt>
                  <dd className="order-1 text-4xl leading-none text-ink md:text-5xl">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid h-[520px] grid-cols-2 gap-3 lg:col-span-6 lg:h-auto lg:min-h-[620px]">
            <ClipReveal className="relative overflow-hidden rounded-[var(--radius-card)]">
              <Image src="/images/courses/DSC_6327.jpg" alt="A student moving through cat pose" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[55%_center]" />
            </ClipReveal>
            <div className="grid gap-3">
              <ClipReveal className="relative overflow-hidden rounded-[var(--radius-card)]">
                <Image src="/images/courses/IMG_3483.jpg" alt="Partner seated forward fold" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </ClipReveal>
              <ClipReveal className="relative overflow-hidden rounded-[var(--radius-card)]">
                <Image src="/images/gallery/Yin_Yoga_Gallery_06.jpg" alt="A seated side stretch with props" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </ClipReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-0 md:pt-0">
        <Reveal stagger={0.1} className="container-x grid gap-3 md:grid-cols-2">
          <article className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-sage-deep p-8 text-cream md:gap-6 md:p-12">
            <h2 className="h2">Our vision</h2>
            <p className="lead text-cream/90">To set a worldwide standard for Yin education — where every graduate makes a real difference in the yoga community.</p>
          </article>
          <article className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-earth p-8 text-cream md:gap-6 md:p-12">
            <h2 className="h2">Our mission</h2>
            <p className="lead text-cream/90">To train skilled, mindful and confident teachers who balance Yin and Yang — on the mat and in life.</p>
          </article>
        </Reveal>
      </section>

      <section className="section bg-sand-soft">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <ClipReveal className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:col-span-6">
            <Image src="/images/courses/IMG_3312.jpg" alt="Students resting in a supported reclined pose" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </ClipReveal>
          <div className="lg:col-span-6">
            <SplitHeading className="h2 text-sage-deep">Quality yoga teachers for the world</SplitHeading>
            <Reveal as="ul" stagger={0.08} className="mt-8 divide-y divide-earth/10 border-y border-earth/10">
              {[
                "Practical teaching sessions from day one",
                "Guidance from experienced lead teachers",
                "Adapting classes to every kind of student",
                "Confidence to teach anywhere in the world",
              ].map((t, i) => (
                <li key={t} className="flex items-baseline gap-5 py-4 text-2xl leading-snug text-ink">
                  <span className="label text-clay">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </Reveal>
            <div className="mt-8">
              <Button href="/200-hour-yin-yang-yoga-teacher-training-in-bali/">Explore the 200 Hour</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SplitHeading className="h2 mb-8 text-sage-deep md:mb-10">Our promise</SplitHeading>
          <Reveal stagger={0.08} className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-earth/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <article key={v} className="flex flex-col gap-6 bg-cream p-7 md:gap-10">
                <span className="label text-clay">0{i + 1}</span>
                <div>
                  <h3 className="h3 text-ink">{v}</h3>
                  <p className="mt-2 text-lg">{valueText[v]}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <Teachers />
      <CtaBand image="/images/courses/IMG_3679.jpg" />
    </>
  );
}
