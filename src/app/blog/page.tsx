import { Suspense } from "react";
import { allPosts, summarize } from "@/lib/blog";
import { PageHero } from "@/components/ui/PageHero";
import { PostCard } from "@/components/blog/PostCard";
import { BlogGrid, BlogGridFromUrl } from "@/components/blog/BlogGrid";
import { Reveal } from "@/components/ui/Motion";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Yin Yoga Blog",
  description: "Authentic and scientific articles on yoga, Yin, teacher training and life in Bali from Yin Yoga Bali School.",
  path: "/blog/",
  image: "/images/courses/IMG_3307-2.jpg",
});

const FEATURED = 3;

export default function BlogPage() {
  const posts = allPosts.map(summarize);
  const [featured, second, third] = posts;
  return (
    <>
      <PageHero image="/images/courses/IMG_3307-2.jpg" title="Yin Yoga Blog" lead="Authentic, scientific insight on yoga — and much more." />
      {/* The grid below searches every post, so the featured block steps aside while a search is active. */}
      <div className="group/blog">
        <section aria-labelledby="featured-heading" className="section group-has-[[data-searching]]/blog:hidden">
          <h2 id="featured-heading" className="sr-only">
            Featured articles
          </h2>
          <Reveal stagger={0.1} className="container-x grid gap-3 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <PostCard post={featured} large />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              <PostCard post={second} />
              <PostCard post={third} />
            </div>
          </Reveal>
        </section>
        <section className="section pt-0 md:pt-0 group-has-[[data-searching]]/blog:pt-14 md:group-has-[[data-searching]]/blog:pt-20">
          <div className="container-x">
            {/* Prerendered without a query; the URL-aware grid takes over in the browser. */}
            <Suspense fallback={<BlogGrid posts={posts} skip={FEATURED} />}>
              <BlogGridFromUrl posts={posts} skip={FEATURED} />
            </Suspense>
          </div>
        </section>
      </div>
    </>
  );
}
