// Downloads the original yinyogabali.com assets into public/images and src/fonts.
// HEIC files are converted to JPEG, large photos are capped at 2400px, and a
// dimensions manifest is written to src/content/images.json.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import heicConvert from "heic-convert";

const ROOT = path.resolve(import.meta.dirname, "..");
const UPLOADS = "https://yinyogabali.com/wp-content/uploads/";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const MAX = 2400;

const m = (dir, files) => files.map((f) => [dir, f]);

const ASSETS = {
  brand: [
    ...m("2025/03/", ["yoga-logo-120px.png", "icon-512px.png"]),
    ...m("2025/06/", [
      "RYS-200-150x150-1-e1750820966761.jpeg",
      "YACEP-Logo-copy-Malo-e1750820363723.jpeg",
      "blog-ya-4-2-e1750821806167.jpg", // RYS-300 badge (renamed after download)
    ]),
  ],
  home: [
    ...m("2025/02/", ["Yin_Yoga_Hero_Section_01.jpg", "Yin-Yang-Yoga-TeacherTraining-Course.webp"]),
    ...m("2025/03/", [
      "Yin_Yoga_Bali_Hero_01.jpg",
      "Yin_Yoga_Bali_Hero_02.jpg",
      "Yin_Yoga_Course_Card_Image_01.jpg",
      "Yin_Yoga_bali_Yoga_Teacher_Training_Course_Carousel_01.jpg",
    ]),
  ],
  testimonials: m("2025/03/", [1, 2, 3].map((n) => `Yin_Yoga_Bali_Students_Testimonail_0${n}.jpg`)),
  gallery: m("2025/03/", [1, 2, 3, 4, 5, 6].map((n) => `Yin_Yoga_Gallery_0${n}.jpg`)),
  teachers: m(
    "2025/03/",
    ["Alberto", "Maya", "Olga", "Paolo", "Pratik_Ji"].map((n) => `Yin_Yoga_School_Teacher_${n}.jpg`),
  ),
  courses: m("2025/03/", [
    "IMG_1942.heic", "IMG_1988.heic", "IMG_2148.heic", "IMG_2547.heic", "IMG_3176.heic",
    "IMG_3185.heic", "IMG_3195.heic", "IMG_3269.heic", "IMG_3297-2.heic", "IMG_3307.heic",
    "IMG_3307-2.heic", "IMG_3312.heic", "IMG_3322.heic", "IMG_3393.heic", "IMG_3411.heic",
    "IMG_3474.heic", "IMG_3483.heic", "IMG_3512.heic", "IMG_3526.heic", "IMG_3527-2.heic",
    "IMG_3671.heic", "IMG_3673.heic", "IMG_3679.heic",
    "IMG_3238-Malo.jpeg", "IMG_3197-Malo.jpeg", "DSC_6327-scaled.jpeg",
    "Yin_Yoga_Bali_100_Hour_Yoga_Teacher_Training_Course_002.jpg",
    "Yin_Yoga_Bali_100_Hour_Yoga_Teacher_Training_Course_013.jpg",
    "Yin_Yoga_Bali_100_Hour_Yoga_Teacher_Training_Course_04.jpg",
  ]),
  rooms: m("2025/03/", [
    ...[1, 2, 3, 4].map((n) => `Yin_Yoga_School_Bali_Private_Room_0${n}.jpg`),
    ...[1, 2, 3].map((n) => `Yin_Yoga_School_Bali_Double_Room_0${n}.jpg`),
    ...[1, 2, 3].map((n) => `Yin_Yoga_Bali_Accomodation_0${n}.jpg`),
  ]),
  retreats: m("2025/03/", [
    ...Array.from({ length: 11 }, (_, i) => `Yin_Yoga_Bali_8_Day_Retreat_${String(i + 1).padStart(2, "0")}.jpg`),
    "Yin_Yoga_Bali_Yoga_Retreat_01.jpg",
    "Yin_Yoga_Bali_Yoga_Retreat_02.jpeg",
    "Yin_Yoga_Bali_Yoga_Retreat_03.jpg",
    "Yin_Yoga_Bali_Yoga_Retreat_03-1.jpg",
    "Yin_Yoga_Bali_Yoga_Retreat_05.jpg",
    "Yin_Yoga_Bali_Yoga_Retreat_06.jpg",
  ]),
};

const FONTS = [
  ["2025/02/Canela-Light.ttf", "Canela-Light.ttf"],
  ["2025/02/Outfit-VariableFont_wght.ttf", "Outfit-Variable.ttf"],
];

async function download(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "*/*" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (i === tries) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 800 * i));
    }
  }
}

const exists = (p) => fs.access(p).then(() => true, () => false);

// Clean output names: drop WordPress suffixes like "-scaled" / "-e1750820966761".
function outName(file) {
  const base = file
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/-scaled$/, "")
    .replace(/-e\d{10,}$/, "")
    .replace(/-150x150-1$/, "");
  const isPng = /\.png$/i.test(file);
  return `${base}.${isPng ? "png" : "jpg"}`;
}

async function processImage(group, dir, file, manifest) {
  const name = outName(file);
  const rel = `/images/${group}/${name}`;
  const dest = path.join(ROOT, "public", rel);
  if (!(await exists(dest))) {
    let buf = await download(UPLOADS + dir + file);
    if (/\.heic$/i.test(file)) {
      buf = Buffer.from(await heicConvert({ buffer: buf, format: "JPEG", quality: 0.92 }));
    }
    let img = sharp(buf).rotate();
    const meta = await img.metadata();
    if ((meta.width ?? 0) > MAX) img = img.resize({ width: MAX, withoutEnlargement: true });
    img = /\.png$/.test(name) ? img.png({ compressionLevel: 9 }) : img.jpeg({ quality: 84, mozjpeg: true });
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, await img.toBuffer());
  }
  const { width, height } = await sharp(dest).metadata();
  manifest[rel] = { w: width, h: height };
  console.log(`✓ ${rel} (${width}x${height})`);
}

async function pool(items, size, fn) {
  const queue = [...items];
  const failures = [];
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (queue.length) {
        const item = queue.shift();
        try {
          await fn(item);
        } catch (err) {
          failures.push(err.message);
          console.error(`✗ ${err.message}`);
        }
      }
    }),
  );
  return failures;
}

const manifest = {};
const jobs = Object.entries(ASSETS).flatMap(([group, list]) => list.map(([dir, f]) => [group, dir, f]));
const failures = await pool(jobs, 5, ([g, d, f]) => processImage(g, d, f, manifest));

for (const [src, name] of FONTS) {
  const dest = path.join(ROOT, "src/fonts", name);
  if (!(await exists(dest))) await fs.writeFile(dest, await download(UPLOADS + src));
  console.log(`✓ font ${name}`);
}

// YouTube poster frames for the lite video embeds.
for (const id of ["1v7hxlqfrak", "gS1Lke3tCm4", "fiOVe2TabmM", "nEHq9vBbFSE"]) {
  const rel = `/images/videos/${id}.jpg`;
  const dest = path.join(ROOT, "public", rel);
  try {
    if (!(await exists(dest))) {
      let buf;
      try {
        buf = await download(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, 1);
      } catch {
        buf = await download(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
      }
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.writeFile(dest, await sharp(buf).jpeg({ quality: 82, mozjpeg: true }).toBuffer());
    }
    const { width, height } = await sharp(dest).metadata();
    manifest[rel] = { w: width, h: height };
    console.log(`✓ ${rel} (${width}x${height})`);
  } catch (err) {
    failures.push(err.message);
  }
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(path.join(ROOT, "src/content/images.json"), JSON.stringify(sorted, null, 2) + "\n");
console.log(`\n${Object.keys(sorted).length} images, ${failures.length} failures`);
if (failures.length) process.exitCode = 1;
