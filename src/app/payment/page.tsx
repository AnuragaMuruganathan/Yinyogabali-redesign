import { Mail } from "lucide-react";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { PaymentMethods } from "@/components/ui/PaymentMethods";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { SplitHeading } from "@/components/ui/Motion";
import { pageMeta } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMeta({
  title: "Payment",
  description: "Secure your place at Yin Yoga Bali with a PayPal deposit or bank transfer.",
  path: "/payment/",
  image: "/images/courses/IMG_3679.jpg",
});

export default function PaymentPage() {
  return (
    <>
      <PageHero image="/images/courses/IMG_3679.jpg" title="Secure your place" lead="Once you’ve been accepted, a 20% deposit confirms your spot — by PayPal or bank transfer." />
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
            <Button href="/payment-terms-refund-policy/" variant="outline">
              Full Policy
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
