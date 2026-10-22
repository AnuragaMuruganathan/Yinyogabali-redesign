// Imports every published post from the WordPress REST API into
// src/content/blog/posts.json. Post HTML is sanitised, internal links are made
// relative, and all post images are downloaded to public/images/blog.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import sanitizeHtml from "sanitize-html";

const ROOT = path.resolve(import.meta.dirname, "..");
const API = "https://yinyogabali.com/wp-json/wp/v2/posts?per_page=100&_embed&status=publish";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const IMG_DIR = path.join(ROOT, "public/images/blog");

const decode = (s) =>
  s
    .replace(/&#8217;|&#8216;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#038;|&amp;/g, "&")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&#8230;|\[&hellip;\]|&hellip;/g, "…")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

const strip = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

async function get(url) {
  for (let i = 1; i <= 3; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (err) {
      if (i === 3) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 800 * i));
    }
  }
}

const imageCache = new Map();
async function localImage(src) {
  if (!src) return null;
  const clean = src.split("?")[0];
  if (imageCache.has(clean)) return imageCache.get(clean);
  const name = path.basename(clean).replace(/\.[a-z0-9]+$/i, "").replace(/[^a-zA-Z0-9_-]/g, "-") + ".jpg";
  const dest = path.join(IMG_DIR, name);
  try {
    await fs.access(dest);
  } catch {
    const buf = Buffer.from(await (await get(clean)).arrayBuffer());
    const out = await sharp(buf)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .flatten({ background: "#FAF9F6" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
    await fs.writeFile(dest, out);
  }
  const { width, height } = await sharp(dest).metadata();
  const result = { src: `/images/blog/${name}`, w: width, h: height };
  imageCache.set(clean, result);
  return result;
}

async function cleanContent(html) {
  // Collect and localise inline images first.
  const srcs = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  const map = {};
  for (const s of srcs) map[s] = await localImage(s);

  return sanitizeHtml(html, {
    allowedTags: ["h2", "h3", "h4", "p", "ul", "ol", "li", "strong", "em", "b", "i", "a", "blockquote", "img", "figure", "figcaption", "br", "table", "thead", "tbody", "tr", "th", "td"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt", "width", "height", "loading"] },
    transformTags: {
      b: "strong",
      i: "em",
      a: (tag, attribs) => {
        let href = attribs.href ?? "";
        href = href.replace(/^https?:\/\/(www\.)?yinyogabali\.com/i, "") || "/";
        const external = /^https?:/i.test(href);
        return {
          tagName: "a",
          attribs: external ? { href, target: "_blank", rel: "noopener noreferrer" } : { href },
        };
      },
      img: (tag, attribs) => {
        const local = map[attribs.src];
        return {
          tagName: "img",
          attribs: local
            ? { src: local.src, width: String(local.w), height: String(local.h), alt: attribs.alt ?? "", loading: "lazy" }
            : { src: attribs.src, alt: attribs.alt ?? "", loading: "lazy" },
        };
      },
    },
    exclusiveFilter: (frame) => ["p", "h2", "h3", "li"].includes(frame.tag) && !frame.text.trim() && !frame.mediaChildren?.length,
  })
    .replace(/<p>\s*(&nbsp;|\s)*<\/p>/g, "")
    .replace(/\n{2,}/g, "\n");
}

const posts = await (await get(API)).json();
await fs.mkdir(IMG_DIR, { recursive: true });

const out = [];
for (const p of posts) {
  const media = p._embedded?.["wp:featuredmedia"]?.[0];
  const featured = await localImage(media?.source_url);
  const terms = (p._embedded?.["wp:term"] ?? []).flat();
  const content = await cleanContent(p.content.rendered);
  const words = strip(content).split(" ").length;
  out.push({
    slug: p.slug,
    title: decode(p.title.rendered),
    date: p.date,
    modified: p.modified,
    excerpt: strip(p.excerpt.rendered).replace(/\s*…$/, "…"),
    description: p.yoast_head_json?.description ? decode(p.yoast_head_json.description) : null,
    seoTitle: p.yoast_head_json?.title ? decode(p.yoast_head_json.title) : null,
    image: featured ? { ...featured, alt: decode(media?.alt_text || p.title.rendered) } : null,
    tags: terms.filter((t) => t.taxonomy === "post_tag").map((t) => decode(t.name).replace(/[​.\s]+$/u, "").trim()),
    readingMinutes: Math.max(2, Math.round(words / 220)),
    content,
  });
  console.log(`✓ ${p.slug}`);
}

out.sort((a, b) => b.date.localeCompare(a.date));
await fs.writeFile(path.join(ROOT, "src/content/blog/posts.json"), JSON.stringify(out, null, 2) + "\n");
console.log(`\n${out.length} posts imported`);
