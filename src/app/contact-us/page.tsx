import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Reveal, SplitHeading } from "@/components/ui/Motion";
import { pageMeta } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Contact Yin Yoga Bali School — WhatsApp, phone or email. Bona Village Inn, Gianyar, Bali.",
  path: "/contact-us/",
  image: "/images/courses/IMG_3312.jpg",
});

const cards = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: InstagramIcon, label: "Instagram", value: site.instagram.handle, href: site.instagram.url },
];

const cardCls = "flex items-start gap-4 bg-sand-soft p-5 md:p-7";

export default function ContactPage() {
  return (
    <>
      <PageHero image="/images/courses/IMG_3312.jpg" title="Contact us" lead="Have any questions? We’d love to hear from you." />

      <section className="section pb-12 md:pb-16">
        <div className="container-x">
        <Reveal stagger={0.06} className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-earth/10 sm:grid-cols-2 lg:grid-cols-3">
          {/* One number for WhatsApp and calls, so one card with both actions. */}
          <div className={`${cardCls} sm:col-span-2 lg:col-span-1`}>
            <WhatsAppIcon className="mt-0.5 size-6 shrink-0 text-sage-deep" aria-hidden="true" />
            <span className="min-w-0">
              <span className="label block text-clay">WhatsApp &amp; phone</span>
              <span translate="no" className="figures mt-2 block whitespace-nowrap text-xl leading-tight text-ink">{site.phone}</span>
              <span className="mt-3 flex gap-4">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="label py-1 text-sage-deep underline decoration-sage/40 underline-offset-4 hover:decoration-sage-deep">
                  Message
                </a>
                <a href={site.phoneHref} className="label inline-flex items-center gap-1.5 py-1 text-sage-deep underline decoration-sage/40 underline-offset-4 hover:decoration-sage-deep">
                  <Phone className="size-3.5" strokeWidth={1.6} aria-hidden="true" /> Call
                </a>
              </span>
            </span>
          </div>
          {cards.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`group ${cardCls} transition-colors hover:bg-sand focus-visible:outline-offset-[-3px]`}
            >
              <Icon className="mt-0.5 size-6 shrink-0 text-sage-deep" strokeWidth={1.3} aria-hidden="true" />
              <span className="min-w-0">
                <span className="label block text-clay">{label}</span>
                <span translate="no" className="mt-2 block whitespace-nowrap text-xl leading-tight text-ink">{value}</span>
              </span>
            </a>
          ))}
        </Reveal>
        </div>
      </section>

      <section className="section pt-0 md:pt-0">
        <div className="container-x grid gap-3 lg:grid-cols-12">
          <div className="rounded-[var(--radius-card)] bg-sand-soft p-7 md:p-12 lg:col-span-6">
            <SplitHeading className="h2 text-sage-deep">Send us a message</SplitHeading>
            <p className="lead mb-8 mt-4">We usually reply within a day.</p>
            <EnquiryForm />
          </div>
          <div className="flex flex-col gap-3 lg:col-span-6">
            <div className="relative min-h-[380px] flex-1 overflow-hidden rounded-[var(--radius-card)] bg-sand">
              {/* Shown until (or instead of) the lazy map loading. */}
              <a
                href={site.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="label absolute inset-0 flex items-center justify-center gap-2 text-earth"
              >
                <MapPin className="size-4" strokeWidth={1.5} aria-hidden="true" /> Open in Google Maps
              </a>
              <iframe
                src={site.address.mapEmbed}
                title="Map: Yin Yoga Bali School & Wellness"
                className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={site.address.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-[var(--radius-card)] bg-earth p-6 text-cream transition-colors hover:bg-ink"
            >
              <MapPin className="size-6 shrink-0" strokeWidth={1.4} />
              <span>
                <span className="label block text-cream/70">Our school &amp; Bali resort</span>
                <span className="mt-1 block text-xl leading-snug">{site.address.full}</span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
