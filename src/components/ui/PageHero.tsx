import Image from "next/image";
import type { ReactNode } from "react";
import { SplitHeading } from "./Motion";
import { HeroDrift } from "./HeroDrift";

/** Full-bleed photo hero used by every interior page. */
export function PageHero({
  image,
  title,
  lead,
  children,
  size = "md",
  position = "center",
}: {
  image: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  size?: "md" | "lg";
  position?: string;
}) {
  return (
    <section
      className={`relative flex items-end overflow-hidden bg-ink text-cream ${
        size === "lg" ? "min-h-[88svh]" : "min-h-[60svh] md:min-h-[66svh]"
      }`}
    >
      <HeroDrift>
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </HeroDrift>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/25" />
      {/* Keeps the transparent header legible over bright or busy photos. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink/60 to-transparent" />
      <div className="container-x relative pb-12 pt-36 md:pb-16">
        <SplitHeading as="h1" immediate className="display max-w-5xl">
          {title}
        </SplitHeading>
        {lead && <p className="lead mt-5 max-w-2xl text-cream/85">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
