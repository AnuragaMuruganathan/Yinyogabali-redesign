import Image from "next/image";
import { Check } from "lucide-react";
import { teachers } from "@/content/people";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { ClipReveal, Reveal, SplitHeading } from "@/components/ui/Motion";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Meet the Team",
  description: "Meet the lead teachers of Yin Yoga Bali — Maya, Pratik, Olga, Alberto and Paolo.",
  path: "/meet-the-team/",
  image: "/images/courses/IMG_3673.jpg",
});

export default function TeamPage() {
  return (
    <>
      <PageHero image="/images/courses/IMG_3673.jpg" title="Know your teachers" lead="Five specialists in Yin, Yang, anatomy, therapy and psychology — one shared heart for teaching." />
      <section className="section">
        <div className="container-x grid gap-3">
          {teachers.map((t, i) => (
            <article key={t.name} className="grid overflow-hidden rounded-[var(--radius-card)] bg-sand-soft md:grid-cols-12">
              <ClipReveal className={`relative aspect-square md:col-span-5 md:aspect-auto md:min-h-[460px] ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={t.photo} alt={`${t.name}, ${t.role}`} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
              </ClipReveal>
              <div className="flex flex-col justify-center gap-6 p-7 md:col-span-7 md:p-12">
                <div>
                  <SplitHeading className="text-[clamp(3rem,6vw,5.5rem)] leading-none text-sage-deep">{t.name}</SplitHeading>
                  <p className="label mt-3 text-clay">{t.role}</p>
                </div>
                <p className="lead max-w-xl text-ink">{t.bio}</p>
                <Reveal as="ul" stagger={0.06} className="grid max-w-xl gap-2 text-lg leading-snug">
                  {t.credentials.map((c) => (
                    <li key={c} className="flex gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-sage-deep" strokeWidth={2} />
                      {c}
                    </li>
                  ))}
                </Reveal>
                <div>
                  <Button href={`https://www.instagram.com/${t.instagram}`} variant="outline" icon={<InstagramIcon className="size-4" />} className="normal-case">
                    @{t.instagram}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Learn with our teachers in Bali" image="/images/courses/IMG_3483.jpg" />
    </>
  );
}
