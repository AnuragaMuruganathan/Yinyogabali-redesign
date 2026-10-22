import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { Intro } from "@/components/home/Intro";
import { Courses } from "@/components/home/Courses";
import { WhyYin } from "@/components/home/WhyYin";
import { Retreats } from "@/components/home/Retreats";
import { Teachers } from "@/components/home/Teachers";
import { Testimonials } from "@/components/home/Testimonials";
import { Gallery } from "@/components/home/Gallery";
import { FaqTeaser } from "@/components/home/FaqTeaser";
import { Ebook } from "@/components/home/Ebook";
import { featuredFaqs } from "@/content/faqs";
import { JsonLd } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: featuredFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <Intro />
      <Courses />
      <WhyYin />
      <Retreats />
      <Teachers />
      <Testimonials />
      <Gallery />
      <FaqTeaser />
      <Ebook />
      <JsonLd data={faqLd} />
    </>
  );
}
