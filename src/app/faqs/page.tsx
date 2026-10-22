import Image from "next/image";
import { Mail } from "lucide-react";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SplitHeading } from "@/components/ui/Motion";
import { JsonLd, pageMeta } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMeta({
  title: "FAQs",
  description: "Answers about our yoga teacher trainings in Bali — experience, styles, accommodation, food, travel, medical support, booking and payment.",
  path: "/faqs/",
  image: "/images/courses/IMG_3185.jpg",
});

const groups = ["Training", "Stay", "Travel & Health", "Booking & payment"] as const;
const images: Record<(typeof groups)[number], string> = {
  Training: "/images/courses/IMG_3483.jpg",
  Stay: "/images/rooms/Yin_Yoga_Bali_Accomodation_02.jpg",
  "Travel & Health": "/images/home/Yin-Yang-Yoga-TeacherTraining-Course.jpg",
  "Booking & payment": "/images/gallery/Yin_Yoga_Gallery_01.jpg",
};

export default function FaqPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero image="/images/courses/IMG_3185.jpg" title="Frequently asked questions" lead="Everything you need to know before you join us in Bali." />
      {groups.map((g, gi) => (
        <section key={g} className={`section ${gi % 2 ? "bg-sand-soft" : ""}`}>
          <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SplitHeading className="h2 text-sage-deep">{g}</SplitHeading>
                <div className="relative mt-6 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:block">
                  <Image src={images[g]} alt="" fill sizes="33vw" className="object-cover" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faqs.filter((f) => f.group === g)} defaultOpen={gi === 0 ? 0 : null} />
            </div>
          </div>
        </section>
      ))}
      <section className="section bg-sage-deep text-cream">
        <div className="container-x flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <SplitHeading className="h2 max-w-2xl">Didn’t find your answer?</SplitHeading>
          <div className="flex flex-wrap gap-3">
            <Button href={whatsappUrl("Hi! I have a question about Yin Yoga Bali.")} variant="light" icon={<WhatsAppIcon className="size-4" />}>
              Ask on WhatsApp
            </Button>
            <Button href={`mailto:${site.email}`} variant="ghost-light" icon={<Mail className="size-4" strokeWidth={1.6} />} title={site.email}>
              Email Us
            </Button>
          </div>
        </div>
      </section>
      <JsonLd data={ld} />
    </>
  );
}
