import { Mail } from "lucide-react";
import { refundPolicy } from "@/content/policy";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { PaymentMethods } from "@/components/ui/PaymentMethods";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Reveal, SplitHeading } from "@/components/ui/Motion";
import { pageMeta } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMeta({
  title: "Payment Terms & Refund Policy",
  description: "Deposit, final payment, cancellation, rescheduling and refund terms for Yin Yoga Bali trainings.",
  path: "/payment-terms-refund-policy/",
  image: "/images/courses/IMG_3671.jpg",
});

export default function PolicyPage() {
  return (
    <>
      <PageHero image="/images/courses/IMG_3671.jpg" title="Payment & refund policy" lead="Clear, fair terms — so you can focus on your practice." />
      <section className="section">
        <div className="container-x">
        <Reveal stagger={0.05} as="ol" className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-earth/10 md:grid-cols-2">
          {refundPolicy.map((p, i) => (
            <li key={p.title} className="flex flex-col gap-4 bg-cream p-7 md:flex-row md:gap-6 md:p-9">
              <span className="shrink-0 text-4xl leading-none text-sage md:w-16 md:text-5xl">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="h3 text-ink">{p.title}</h2>
                <p className="mt-2 text-lg">{p.text}</p>
              </div>
            </li>
          ))}
        </Reveal>
        </div>
      </section>
      <PaymentMethods />
      <section className="section">
        <div className="container-x flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <SplitHeading className="h2 max-w-xl text-sage-deep">Questions about payment?</SplitHeading>
          <div className="flex flex-wrap gap-3">
            <Button href={whatsappUrl("Hi! I have a question about payment.")} icon={<WhatsAppIcon className="size-4" />}>
              Ask on WhatsApp
            </Button>
            <Button href={`mailto:${site.email}`} variant="outline" icon={<Mail className="size-4" strokeWidth={1.6} />} title={site.email}>
              Email Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
