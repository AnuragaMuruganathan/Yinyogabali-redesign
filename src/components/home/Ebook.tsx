import Image from "next/image";
import { EbookForm } from "@/components/ui/EbookForm";
import { SplitHeading } from "@/components/ui/Motion";

export function Ebook() {
  return (
    <section className="section pt-0 pb-6 md:pt-0 md:pb-8">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[var(--radius-card)] bg-sage-deep text-cream lg:grid-cols-2">
          <div className="relative min-h-[220px] lg:min-h-[360px]">
            <Image src="/images/home/Yin-Yang-Yoga-TeacherTraining-Course.jpg" alt="Students in a supported Yin pose" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center gap-6 p-7 md:px-12 md:py-9">
            <div>
              <SplitHeading className="h2 text-[clamp(2rem,3.2vw,3rem)]">Your free Yin Yoga Guide</SplitHeading>
              <p className="lead mt-3 max-w-md text-cream">Poses, props and practice tips from our teachers — we email it to you personally.</p>
            </div>
            <EbookForm />
          </div>
        </div>
      </div>
    </section>
  );
}
