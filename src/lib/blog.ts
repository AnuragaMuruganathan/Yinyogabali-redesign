import posts from "@/content/blog/posts.json";

export type Post = (typeof posts)[number];

export const allPosts: Post[] = posts;

export const getPost = (slug: string) => allPosts.find((p) => p.slug === slug);

export function relatedPosts(post: Post, count = 3) {
  const tags = new Set(post.tags.map((t) => t.toLowerCase()));
  return allPosts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: p.tags.filter((t) => tags.has(t.toLowerCase())).length }))
    .sort((a, b) => b.score - a.score || b.p.date.localeCompare(a.p.date))
    .slice(0, count)
    .map(({ p }) => p);
}

export const formatPostDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));

/** Real school photos used when a post's own featured image is too small, or a generic stock shot. */
const COVER_FALLBACKS = [
  { src: "/images/courses/IMG_2547.jpg", alt: "Students practising in the open-air shala" },
  { src: "/images/courses/IMG_3673.jpg", alt: "Students resting in a reclined Yin pose" },
  { src: "/images/courses/IMG_3483.jpg", alt: "Partner seated forward fold in the shala" },
  { src: "/images/courses/IMG_3671.jpg", alt: "A student resting in child's pose" },
  { src: "/images/courses/IMG_3474.jpg", alt: "Partner stretch during teacher training" },
  { src: "/images/courses/IMG_3185.jpg", alt: "A supported Yin pose with props" },
  { src: "/images/courses/IMG_3679.jpg", alt: "A student in a supported side-lying pose" },
  { src: "/images/courses/IMG_3176.jpg", alt: "A student resting forward over a bolster" },
  { src: "/images/courses/IMG_3322.jpg", alt: "Students exploring a pose against the shala wall" },
  { src: "/images/courses/IMG_3312.jpg", alt: "Students resting in a supported reclined pose" },
].map((f) => ({ ...f, w: 1800, h: 1350 }));

const MIN_COVER_WIDTH = 800;

/** Posts whose featured image is a stock gym/studio photo that clashes with the real shala. */
const STOCK_COVERS = new Set([
  "best-yoga-teacher-training-expect-guide",
  "yoga-training-programs-compare-guide",
  "yoga-school-in-bali-for-international-students",
  "advanced-yoga-teacher-training-challenges",
  "core-yoga-teacher-training-breath-movement",
  "how-top-yoga-training-programs-improve-physical-emotional-wellness",
  "why-yoga-training-programs-popular-modern-wellness-goals",
  "yoga-certification-mistakes-to-avoid-before-enrolling",
  "best-yoga-teacher-training-program-choosing-guide",
  "core-yoga-teacher-training-builds-inner-strength",
  "why-yoga-teacher-training-bali-feels-more-like-a-life-retreat",
  "yoga-teacher-training-bali-how-tropical-living-enhances-your-practice",
]);

/** The post's featured image, or a school photo when the original would be upscaled or is stock. */
export function coverImage(post: Post) {
  if (post.image && post.image.w >= MIN_COVER_WIDTH && !STOCK_COVERS.has(post.slug)) return post.image;
  // Index-based, so neighbouring posts on the blog page never share a fallback.
  const i = Math.max(0, allPosts.indexOf(post));
  return COVER_FALLBACKS[i % COVER_FALLBACKS.length];
}

/** What a post card needs. Kept small so client-side lists don't ship every article's HTML. */
export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  readingMinutes: number;
  dateLabel: string;
  cover: { src: string; alt: string };
};

export const summarize = (p: Post): PostSummary => {
  const { src, alt } = coverImage(p);
  return { slug: p.slug, title: p.title, excerpt: p.excerpt, tags: p.tags, readingMinutes: p.readingMinutes, dateLabel: formatPostDate(p.date), cover: { src, alt } };
};
