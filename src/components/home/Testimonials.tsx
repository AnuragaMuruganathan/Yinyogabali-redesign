import { testimonials } from "@/content/people";
import { TestimonialCarousel } from "@/components/ui/TestimonialCarousel";
import { SplitHeading } from "@/components/ui/Motion";

export function Testimonials() {
  return (
    <section className="section bg-sand">
      <div className="container-x">
        <SplitHeading className="h2 mb-10 max-w-3xl text-earth md:mb-14">What students are saying</SplitHeading>
        <TestimonialCarousel items={testimonials} />
      </div>
    </section>
  );
}
