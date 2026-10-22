"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

/**
 * Poster-first YouTube embed: the iframe only loads after a click.
 * The poster always keeps the 16:9 frame (YouTube thumbnails carry their own
 * titles, so cropping them cuts words) and the title sits below as a caption.
 */
export function LiteYouTube({
  id,
  title,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  large = false,
}: {
  id: string;
  title: string;
  className?: string;
  sizes?: string;
  large?: boolean;
}) {
  const [active, setActive] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  // The poster button is replaced by the player, so hand keyboard focus to it.
  useEffect(() => {
    if (active) frame.current?.focus();
  }, [active]);
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <div className="group relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-ink">
        {active ? (
          <iframe
            ref={frame}
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            // Inset ring: the frame clips anything drawn outside it.
            className="focus-tile absolute inset-0 size-full rounded-[inherit]"
            aria-label={`Play video: ${title}`}
          >
            <Image src={`/images/videos/${id}.jpg`} alt="" fill sizes={sizes} className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-soft)] group-hover:scale-[1.03]" />
            <span className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/0" />
            <span
              className={`absolute bottom-4 right-4 flex items-center justify-center rounded-full bg-cream text-ink shadow-[0_8px_24px_-8px_rgba(58,44,35,0.6)] transition-transform duration-500 group-hover:scale-110 md:bottom-5 md:right-5 ${
                large ? "size-16" : "size-12"
              }`}
            >
              <Play className="ml-0.5 size-5 fill-current" strokeWidth={0} />
            </span>
          </button>
        )}
      </div>
      <figcaption className="label opacity-80">{title}</figcaption>
    </figure>
  );
}
