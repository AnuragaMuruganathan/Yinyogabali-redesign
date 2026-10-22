import { Suspense } from "react";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { testimonials } from "@/content/people";
import { PageHero } from "@/components/ui/PageHero";
import { ApplyForm } from "@/components/ui/ApplyForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { pageMeta } from "@/lib/seo";
import { ApplyLead } from "./ApplyLead";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMeta({
  title: "Apply — Yoga Teacher Training Registration",
  description: "Apply for a Yin Yoga Bali teacher training or retreat. Choose your course, dates and room — we reply within a day.",
  path: site.applyPath,
  image: "/images/courses/IMG_2547.jpg",
});

const steps = [
  ["Apply", "Send your details via WhatsApp or email."],
  ["Connect", "We reply within a day to answer questions."],
  ["Secure", "A 20% deposit confirms your place."],
];

const trainingLead = "Begin your yoga teacher training journey — it takes two minutes.";

export default function ApplyPage() {
  const quote = testimonials[0];
  return (
    <>
      <PageHero
        image="/images/courses/IMG_2547.jpg"
        title="Enrolment form"
        lead={
          <Suspense fallback={trainingLead}>
            <ApplyLead training={trainingLead} />
          </Suspense>
        }
      />
      <section className="section">
        {/* Steps come first so phones see the deposit terms before the form; on desktop they sit atop the sidebar. */}
        <div className="container-x grid gap-3 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-cream/15 lg:col-span-4 lg:col-start-9 lg:row-start-1">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-5 bg-sage-deep p-5 text-cream md:p-6">
                <span className="w-7 shrink-0 text-4xl leading-none text-cream/60">{i + 1}</span>
                <span>
                  <span className="block text-2xl leading-tight">{t}</span>
                  <span className="mt-1 block text-lg text-cream/80">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="rounded-[var(--radius-card)] bg-sand-soft p-6 md:p-12 lg:col-span-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <Suspense fallback={<div className="h-[720px]" aria-hidden="true" />}>
              <ApplyForm />
            </Suspense>
          </div>
          <aside className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9 lg:row-start-2">
            <figure className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-sand p-7">
              <blockquote className="text-2xl leading-snug text-ink">&ldquo;{quote.quote}&rdquo;</blockquote>
              <figcaption className="flex items-center gap-4">
                <Image src={quote.photo} alt="" width={64} height={64} className="size-16 rounded-full object-cover" />
                <span className="label text-clay">
                  {quote.name} · {quote.course}
                </span>
              </figcaption>
            </figure>
            <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-earth/10">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-cream p-5 text-lg hover:bg-sand-soft focus-visible:outline-offset-[-3px]">
                <WhatsAppIcon className="size-5 text-sage-deep" /> Chat on WhatsApp
              </a>
              <a href={site.phoneHref} className="flex items-center gap-4 bg-cream p-5 text-lg hover:bg-sand-soft focus-visible:outline-offset-[-3px]">
                <Phone className="size-5 text-sage-deep" strokeWidth={1.5} />{" "}
                <span translate="no" className="figures whitespace-nowrap text-base">
                  {site.phone}
                </span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 bg-cream p-5 text-lg hover:bg-sand-soft focus-visible:outline-offset-[-3px]">
                <Mail className="size-5 text-sage-deep" strokeWidth={1.5} />{" "}
                <span translate="no" className="whitespace-nowrap">
                  {site.email}
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
