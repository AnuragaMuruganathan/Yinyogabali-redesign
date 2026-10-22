import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { allPosts, coverImage, formatPostDate, getPost, relatedPosts, summarize } from "@/lib/blog";
import { courses } from "@/content/courses";
import { site } from "@/content/site";
import { PostCard } from "@/components/blog/PostCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { Button } from "@/components/ui/Button";
import { JsonLd, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const cover = coverImage(post);
  return {
    ...pageMeta({
      title: post.seoTitle ?? post.title,
      description: post.description ?? post.excerpt,
      path: `/${post.slug}/`,
      image: cover?.src,
      absolute: Boolean(post.seoTitle),
    }),
    openGraph: { type: "article", publishedTime: post.date, modifiedTime: post.modified, images: cover ? [{ url: cover.src }] : undefined },
  };
}

/** Drops the 300–410px banner crops WordPress left inside posts; they only show as blurry strips. */
const withoutThumbnails = (html: string) =>
  html.replace(/<img[^>]*\swidth="(\d+)"[^>]*>/g, (tag, w: string) => (Number(w) < 600 ? "" : tag)).replace(/<(p|figure)>\s*<\/\1>/g, "");

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const related = relatedPosts(post);
  // Imported WordPress tags include whole sentences; only short ones work as topic links.
  const tags = post.tags.filter((t) => t.length <= 40);
  const cover = coverImage(post);
  // Full-width hero only when the photo can fill it without upscaling.
  const wide = (cover?.w ?? 0) >= 1600 && (cover?.h ?? 0) >= 800;

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.modified,
    image: cover ? `${site.url}${cover.src}` : undefined,
    author: { "@type": "Organization", name: site.legalName },
    publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}/images/brand/yoga-logo-120px.png` } },
    mainEntityOfPage: `${site.url}/${post.slug}/`,
  };

  return (
    <>
      <article className="pt-[120px] md:pt-[140px]">
        <header className="container-x grid gap-8 pb-8 md:pb-10 lg:grid-cols-12 lg:items-end">
          <div className={wide ? "lg:col-span-10" : "lg:col-span-7"}>
            <Link href="/blog/" className="label inline-flex min-h-10 items-center gap-2 text-clay hover:text-earth">
              <ArrowLeft className="size-4" strokeWidth={1.6} /> Blog
            </Link>
            <h1 className="mt-4 text-[clamp(2.5rem,5.4vw,5rem)] leading-[1.02] tracking-[-0.025em] text-ink">{post.title}</h1>
            <p className="label mt-6 text-clay">
              {formatPostDate(post.date)} · {post.readingMinutes} min read · {site.name}
            </p>
          </div>
          {!wide && cover && (
            <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-sand lg:col-span-5">
              <Image src={cover.src} alt={cover.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          )}
        </header>
        {wide && cover && (
          <div className="container-x">
            <div className="relative aspect-[16/8] overflow-hidden rounded-[var(--radius-card)] bg-sand">
              <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        )}

        {/* 7/5 like the header, so the ~68ch text column sits flush against the sidebar. */}
        <div className="container-x grid gap-12 pb-12 pt-8 md:py-16 lg:grid-cols-12 lg:gap-8">
          <div className="prose-yoga lg:col-span-7" dangerouslySetInnerHTML={{ __html: withoutThumbnails(post.content) }} />
          <aside className="lg:col-span-5">
            <div className="grid gap-3 lg:sticky lg:top-28">
              <div className="rounded-[var(--radius-card)] bg-sage-deep p-7 text-cream">
                <p className="h3">Train with us in Bali</p>
                <p className="mt-2 text-lg text-cream/85">Yoga Alliance certified Yin &amp; Yang teacher trainings.</p>
                <div className="mt-6">
                  <Button href={site.applyPath} variant="light">
                    Apply Now
                  </Button>
                </div>
              </div>
              <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-earth/10">
                {courses.map((c) => (
                  <li key={c.slug}>
                    <Link href={c.path} className="group flex items-center gap-4 bg-sand-soft p-4 transition-colors hover:bg-sand focus-visible:outline-offset-[-3px]">
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                        <Image src={c.card} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-xl leading-tight text-ink">{c.name}</span>
                        <span className="label mt-1 block text-clay">
                          {c.duration} · {c.certification}
                        </span>
                      </span>
                      <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} />
                    </Link>
                  </li>
                ))}
              </ul>
              {tags.length > 0 && (
                <ul aria-label="Related topics" className="flex flex-wrap gap-2 pt-2">
                  {tags.map((t) => (
                    <li key={t}>
                      <Link href={`/blog/?q=${encodeURIComponent(t)}`} className="chip text-earth transition-colors hover:bg-sand">
                        {t}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </article>

      <section className="section bg-sand-soft">
        <div className="container-x">
          <h2 className="h2 mb-8 text-sage-deep">Keep reading</h2>
          <ul className="grid gap-3 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PostCard post={summarize(p)} surface="bg-cream" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={ld} />
    </>
  );
}
