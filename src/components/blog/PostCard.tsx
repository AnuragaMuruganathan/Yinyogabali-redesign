import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/lib/blog";

export function PostCard({ post, large = false, surface = "bg-sand-soft" }: { post: PostSummary; large?: boolean; surface?: string }) {
  return (
    <Link href={`/${post.slug}/`} className={`group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] ${surface}`}>
      <div className={`relative overflow-hidden bg-sand ${large ? "aspect-[16/10] lg:aspect-auto lg:min-h-[420px] lg:flex-1" : "aspect-[16/10]"}`}>
        {/* The title below already says what the photo shows. */}
        <Image
          src={post.cover.src}
          alt=""
          fill
          sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-soft)] group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-col gap-3 ${large ? "p-7 md:p-10" : "flex-1 p-6"}`}>
        <p className="label text-clay">
          {post.dateLabel} · {post.readingMinutes} min read
        </p>
        <h3 className={`text-ink transition-colors group-hover:text-sage-deep ${large ? "h2" : "text-[1.6rem] leading-[1.15]"}`}>{post.title}</h3>
        <p className={`line-clamp-2 text-lg text-earth ${large ? "lead max-w-2xl" : ""}`}>{post.excerpt}</p>
      </div>
    </Link>
  );
}
