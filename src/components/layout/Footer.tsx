import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsappUrl } from "@/lib/whatsapp";

const school = [
  { label: "About Us", href: "/about-yin-yoga-bali/" },
  { label: "Meet the Team", href: "/meet-the-team/" },
  { label: "Testimonials", href: "/testimonials/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Blog & Resources", href: "/blog/" },
  { label: "Contact", href: "/contact-us/" },
];

// Same names as the header menus, so a programme is called one thing everywhere.
const trainings = nav.find((n) => n.label === "Courses")?.children ?? [];
const retreats = nav.find((n) => n.label === "Retreats")?.children ?? [];

export function Footer() {
  // Heavier hairline than the site default: Canela Light thins out on the sand background.
  return (
    <footer className="relative overflow-hidden bg-sand text-ink [-webkit-text-stroke:0.6px_currentColor]">
      {/* Brand row above 2×2 link columns until xl, where all five sit in one row. */}
      <div className="container-x grid gap-8 py-7 md:grid-cols-2 md:gap-x-10 md:pb-5 md:pt-7 lg:grid-cols-4 xl:grid-cols-[1.25fr_1fr_1fr_0.8fr_1.1fr]">
        <div className="md:col-span-2 lg:col-span-4 xl:col-span-1">
          <Image src="/images/brand/yoga-logo-120px.png" alt={site.legalName} width={399} height={121} className="h-12 w-auto brightness-[0.8] contrast-125 saturate-150" />
          <p className="mt-2 max-w-sm text-base leading-snug text-earth">{site.tagline}</p>
          <div className="mt-3 flex gap-2">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-11 items-center justify-center rounded-full border border-earth/25 transition-colors hover:bg-earth hover:text-cream"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex size-11 items-center justify-center rounded-full border border-earth/25 transition-colors hover:bg-earth hover:text-cream"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <FooterCol title="Trainings">
          {trainings.map((c) => (
            <FooterLink key={c.href} href={c.href}>
              {c.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Retreats">
          {retreats.map((r) => (
            <FooterLink key={r.href} href={r.href}>
              {r.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="School">
          {school.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Visit">
          <li>
            <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 py-2 hover:text-sage-deep md:py-0.5">
              <MapPin className="mt-1 size-4 shrink-0" strokeWidth={1.5} />
              <span translate="no">{site.address.short}</span>
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className="flex items-center gap-3 py-2 hover:text-sage-deep md:py-0.5">
              <Phone className="size-4 shrink-0" strokeWidth={1.5} />
              <span className="figures whitespace-nowrap text-[0.95rem]">{site.phone}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 py-2 hover:text-sage-deep md:py-0.5">
              <Mail className="size-4 shrink-0" strokeWidth={1.5} />
              <span translate="no" className="whitespace-nowrap">
                {site.email}
              </span>
            </a>
          </li>
        </FooterCol>
      </div>

      <div className="border-t border-earth/15">
        <div className="container-x label flex flex-col items-start justify-between gap-1 py-3 text-earth md:flex-row md:items-center md:gap-3 md:py-2">
          <p>
            © {new Date().getFullYear()} <span translate="no">{site.legalName}</span>. All rights reserved.
          </p>
          <Link href="/payment-terms-refund-policy/" className="py-2 hover:text-ink md:py-1">
            Payment & Refund Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="label mb-2 text-clay">{title}</p>
      <ul className="text-base leading-snug">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="block py-2 transition-colors hover:text-sage-deep md:py-0.5">
        {children}
      </Link>
    </li>
  );
}
