import Image from "next/image";
import Link from "next/link";
import { featuredFaqs } from "@/content/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ClipReveal, SplitHeading } from "@/components/ui/Motion";
import { whatsappUrl } from "@/lib/whatsapp";

export function FaqTeaser({ image = "/images/courses/IMG_3185.jpg", imageAlt = "Students practising at the shala in Bali" }: { image?: string; imageAlt?: string }) {
  return (
    <section className="section pt-0 pb-8 md:pt-0 md:pb-10">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SplitHeading className="h2 text-sage-deep">Frequently asked questions</SplitHeading>
            <p className="lead mt-5 max-w-md">Still wondering? We reply on WhatsApp within a day.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={whatsappUrl("Hi! I have a question about your yoga teacher training.")} icon={<WhatsAppIcon className="size-4" />}>
                Ask on WhatsApp
              </Button>
              <Button href="/faqs/" variant="outline" icon={false}>
                All FAQs
              </Button>
            </div>
            <ClipReveal className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:block">
              <Image src={image} alt={imageAlt} fill sizes="40vw" className="object-cover" />
            </ClipReveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Accordion items={featuredFaqs} />
          <p className="mt-6 text-lg">
            More answers on our{" "}
            <Link href="/faqs/" className="text-sage-deep underline decoration-sage/40 underline-offset-4 hover:decoration-sage-deep">
              FAQ page
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
