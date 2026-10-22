import type { ReactNode } from "react";

/** Wraps the scrolling gallery rows. Rows pause on hover, and stay still with reduced motion. */
export function GalleryMarquee({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3" role="group" aria-label="Photos from life at Yin Yoga Bali">
      {children}
    </div>
  );
}
