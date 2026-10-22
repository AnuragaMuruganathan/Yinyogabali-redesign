import Image from "next/image";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { SplitHeading } from "@/components/ui/Motion";
import { GalleryMarquee } from "./GalleryMarquee";

const rowA = [
  "/images/gallery/Yin_Yoga_Gallery_01.jpg",
  "/images/courses/IMG_3312.jpg",
  "/images/gallery/Yin_Yoga_Gallery_03.jpg",
  "/images/rooms/Yin_Yoga_Bali_Accomodation_03.jpg",
  "/images/gallery/Yin_Yoga_Gallery_04.jpg",
  "/images/courses/IMG_1988.jpg",
  "/images/gallery/Yin_Yoga_Gallery_02.jpg",
];
const rowB = [
  "/images/courses/IMG_3679.jpg",
  "/images/courses/IMG_1942.jpg",
  "/images/courses/IMG_3322.jpg",
  "/images/rooms/Yin_Yoga_Bali_Accomodation_02.jpg",
];

function Row({ images, reverse = false }: { images: string[]; reverse?: boolean }) {
  return (
    <div className="no-scrollbar flex overflow-hidden motion-reduce:overflow-x-auto">
      <div
        className="flex shrink-0 gap-3 pr-3 motion-safe:animate-[marquee_70s_linear_infinite] hover:[animation-play-state:paused]"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {[...images, ...images].map((src, i) => (
          // The second copy only exists for the seamless loop; reduced motion hides it.
          <div key={`${src}-${i}`} className={`relative h-[220px] w-[300px] shrink-0 overflow-hidden rounded-[var(--radius-card)] md:h-[300px] md:w-[420px] ${i >= images.length ? "motion-reduce:hidden" : ""}`}>
            <Image src={src} alt="" fill sizes="420px" className="object-cover" aria-hidden={i >= images.length} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <section className="section overflow-hidden pb-8 md:pb-10">
      <div className="container-x mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
        <SplitHeading className="h2 max-w-2xl text-sage-deep">Life at the shala</SplitHeading>
        <Button href={site.instagram.url} variant="outline" icon={<InstagramIcon className="size-4" />}>
          {site.instagram.handle}
        </Button>
      </div>
      <GalleryMarquee>
        <Row images={rowA} />
        <Row images={rowB} reverse />
      </GalleryMarquee>
    </section>
  );
}
