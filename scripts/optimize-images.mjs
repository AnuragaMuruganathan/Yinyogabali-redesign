// Shrinks everything in public/images in place so the deployment stays small.
// Photos are capped per folder (next/image never needs more than these widths),
// re-encoded with mozjpeg and stripped of metadata. A file is only replaced when
// the new version is smaller. src/content/images.json is refreshed afterwards.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const IMAGES = path.join(ROOT, "public/images");

// Longest edge per folder, sized to the largest slot each folder fills on a 2x screen.
const MAX_EDGE = {
  home: 1800,
  courses: 1800,
  retreats: 1800,
  rooms: 1600,
  gallery: 1400,
  blog: 1600,
  videos: 1280,
  teachers: 1000,
  testimonials: 900,
  brand: 512,
};
const QUALITY = 76;

const walk = async (dir) =>
  (await fs.readdir(dir, { withFileTypes: true })).flatMap((d) => (d.isDirectory() ? [] : [path.join(dir, d.name)]));

let before = 0;
let after = 0;
const manifest = {};

for (const folder of await fs.readdir(IMAGES)) {
  const max = MAX_EDGE[folder] ?? 2000;
  for (const file of await walk(path.join(IMAGES, folder))) {
    const ext = path.extname(file).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;

    const input = await fs.readFile(file);
    const pipeline = sharp(input).rotate().resize({ width: max, height: max, fit: "inside", withoutEnlargement: true });
    const output =
      ext === ".png"
        ? await pipeline.png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer()
        : await pipeline.jpeg({ quality: QUALITY, mozjpeg: true, progressive: true }).toBuffer();

    const best = output.length < input.length ? output : input;
    if (best === output) await fs.writeFile(file, output);
    before += input.length;
    after += best.length;

    const { width, height } = await sharp(best).metadata();
    manifest["/" + path.relative(path.join(ROOT, "public"), file).replaceAll(path.sep, "/")] = { w: width, h: height };
  }
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(path.join(ROOT, "src/content/images.json"), JSON.stringify(sorted, null, 2) + "\n");

const mb = (n) => (n / 1024 / 1024).toFixed(2) + " MB";
console.log(`public/images: ${mb(before)} → ${mb(after)}`);
