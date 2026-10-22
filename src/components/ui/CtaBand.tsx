import Image from "next/image";
import { Button } from "./Button";
import { Parallax, SplitHeading } from "./Motion";
import { WhatsAppIcon } from "./BrandIcons";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

/** Closing photo band with the two primary actions. */
export function CtaBand({
  title = "Begin your journey in Bali",
  lead = "Small groups, personal mentorship and a certificate recognised worldwide.",
  image = "/images/courses/IMG_3671.jpg",
  message,
  applyHref = site.applyPath,
  label,
  applyLabel = "Apply Now",
}: {
  title?: string;
  lead?: string;
  image?: string;
  message?: string;
  /** Pass `${site.applyPath}?course=<slug>` so the form keeps the programme selected. */
  applyHref?: string;
  /** Primary button text, e.g. "Reserve Your Place" on retreats. Defaults to "Apply Now". */
  label?: string;
  /** @deprecated Use `label`. */
  applyLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <Parallax className="absolute inset-0" amount={16}>
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div aria-hidden="true" className="absolute inset-0 bg-ink/65" />
      <div className="container-x relative flex min-h-[440px] flex-col items-center justify-center py-16 text-center md:min-h-[520px]">
        <SplitHeading className="h2 max-w-3xl">{title}</SplitHeading>
        <p className="lead mt-4 max-w-xl text-cream/85">{lead}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={applyHref} variant="light">
            {label ?? applyLabel}
          </Button>
          <Button href={whatsappUrl(message)} variant="ghost-light" icon={<WhatsAppIcon className="size-4" />}>
            Ask on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
