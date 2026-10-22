import Image from "next/image";
import type { Course } from "@/content/courses";
import { site, videos } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal, SplitHeading } from "@/components/ui/Motion";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqTeaser } from "@/components/home/FaqTeaser";
import { JsonLd } from "@/lib/seo";
import { formatRange, nextBatch, upcomingBatches } from "@/lib/dates";
import { ProgramHero } from "./ProgramHero";
import { SectionNav } from "./SectionNav";
import { Overview } from "./Overview";
import { Inclusions } from "./Inclusions";
import { Curriculum } from "./Curriculum";
import { Schedule } from "./Schedule";
import { Rooms } from "./Rooms";
import { DatesFees } from "./DatesFees";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "included", label: "What’s Included" },
  { id: "curriculum", label: "Curriculum" },
  { id: "schedule", label: "Daily Schedule" },
  { id: "stay", label: "Stay & Food" },
  { id: "dates", label: "Dates & Fees" },
  { id: "faq", label: "FAQ" },
];

export function CoursePage({ course }: { course: Course }) {
  const upcoming = upcomingBatches(course.batchGroups);
  const next = nextBatch(course.batchGroups);
  // Name the group when a page sells more than one length, e.g. "Next 50h start".
  const nextGroup = next && course.batchGroups.length > 1 ? upcoming.find((g) => g.batches.includes(next)) : undefined;
  const nextHours = nextGroup?.label.match(/^(\d+) Hour/)?.[1];
  const nextLabel = nextHours ? `Next ${nextHours}h start` : "Next start";
  // "From" prices follow what can actually be booked; the list price is the fallback.
  const bookable = upcoming.flatMap((g) => g.batches);
  const fromFees = bookable.length
    ? { private: Math.min(...bookable.map((b) => b.private)), shared: Math.min(...bookable.map((b) => b.shared)) }
    : course.fees;
  const apply = `${site.applyPath}?course=${course.slug}`;
  // One label for the form everywhere on the page; WhatsApp is offered by the FAQ, the dates table and the closing band.
  const applyLabel = next ? "Apply Now" : "Join the waitlist";
  const courseVideos = course.videos.map((id) => videos.find((v) => v.id === id)).filter((v) => v !== undefined);
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    provider: { "@type": "Organization", name: site.legalName, sameAs: site.url },
    hasCourseInstance: upcoming.flatMap((g) =>
      g.batches.map((b) => ({
        "@type": "CourseInstance",
        name: g.label,
        courseMode: "onsite",
        startDate: b.start,
        endDate: b.end,
        location: { "@type": "Place", name: site.legalName, address: site.address.full },
        offers: { "@type": "Offer", price: b.shared, priceCurrency: "USD", availability: "https://schema.org/InStock" },
      })),
    ),
  };

  return (
    <>
      <ProgramHero
        images={course.hero}
        title={course.title}
        lead={course.intro}
        chips={[course.style, course.duration, course.certification]}
        actions={
          <Button href={apply} variant="light">
            {applyLabel}
          </Button>
        }
        aside={
          <div className="flex items-center gap-4 rounded-2xl bg-cream/10 p-4 pr-6 backdrop-blur-md">
            <Image src={course.badge} alt={course.certification} width={110} height={110} className="size-16 rounded-full bg-white object-contain p-0.5" />
            <div>
              <p className="label text-cream/70">{next ? nextLabel : "Next dates"}</p>
              <p className="text-2xl leading-tight">{next ? formatRange(next.start, next.end) : "Announced soon"}</p>
            </div>
          </div>
        }
      />
      {/* The section nav stays stuck only until the closing band. */}
      <div>
        <SectionNav
          items={sections}
          cta={
            <Button href={apply} className="min-h-11 py-2">
              {applyLabel}
            </Button>
          }
        />
        <Overview title="Course overview" intro={course.description} facts={course.facts} takeaways={course.takeaways} eligibility={course.eligibility} />
        <Inclusions items={course.inclusions} note="Not included: flights and visa. Airport transfers on request." />
        <Curriculum modules={course.curriculum} image={course.images.curriculum} curriculumUrl={course.curriculumUrl} />
        <Schedule items={course.schedule} image={course.images.schedule} />
        <Rooms fees={fromFees} />
        <DatesFees courseSlug={course.slug} groups={course.batchGroups} courseName={course.name} />
        <section className="section">
          <div className="container-x">
            <SplitHeading className="h2 mb-8 text-sage-deep md:mb-10">Inside the training</SplitHeading>
            <Reveal stagger={0.1} className="grid gap-x-3 gap-y-8 md:grid-cols-2">
              {courseVideos.map((v) => (
                <LiteYouTube key={v.id} id={v.id} title={v.title} />
              ))}
            </Reveal>
          </div>
        </section>
        <Testimonials />
        <div id="faq">
          <FaqTeaser image={course.images.faq} />
        </div>
      </div>
      <CtaBand
        title={`Join the ${course.name}`}
        image={course.images.cta}
        message={`Hi! I'm interested in the ${course.name}.`}
        applyHref={apply}
        label={applyLabel}
      />
      <JsonLd data={courseLd} />
    </>
  );
}
