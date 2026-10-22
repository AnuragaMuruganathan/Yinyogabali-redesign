import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { courses } from "@/content/courses";
import { retreats } from "@/content/retreats";
import { allPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    ...courses.map((c) => ({ path: c.path, priority: 0.9 })),
    ...retreats.map((r) => ({ path: r.path, priority: 0.8 })),
    { path: site.applyPath, priority: 0.8 },
    { path: "/about-yin-yoga-bali/", priority: 0.7 },
    { path: "/meet-the-team/", priority: 0.7 },
    { path: "/testimonials/", priority: 0.6 },
    { path: "/faqs/", priority: 0.6 },
    { path: "/contact-us/", priority: 0.6 },
    { path: "/blog/", priority: 0.6 },
    { path: "/payment-terms-refund-policy/", priority: 0.3 },
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path}`, changeFrequency: "monthly" as const, priority: p.priority })),
    ...allPosts.map((p) => ({ url: `${site.url}/${p.slug}/`, lastModified: p.modified, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
