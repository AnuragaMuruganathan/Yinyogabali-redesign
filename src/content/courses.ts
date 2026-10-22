export type Batch = {
  start: string; // ISO date
  end: string;
  seats: string;
  private: number;
  shared: number;
};

export type BatchGroup = { label: string; batches: Batch[] };

export type Course = {
  slug: string;
  path: string;
  hours: string;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  style: string;
  duration: string;
  level: string;
  certification: string;
  badge: string;
  card: string;
  /** Slideshow behind the page title — lead with a wide, calm shot. */
  hero: string[];
  /** One photo per section; none of these repeat the hero slides, and no photo appears twice on one page. */
  images: { curriculum: string; schedule: string; faq: string; cta: string };
  /** YouTube ids from `videos` in site.ts that fit this course. */
  videos: string[];
  facts: { label: string; value: string }[];
  takeaways: string[];
  inclusions: string[];
  eligibility: string;
  curriculum: { title: string; items: string[] }[];
  schedule: { time: string; activity: string }[];
  fees: { private: number; shared: number };
  batchGroups: BatchGroup[];
  curriculumUrl?: string;
};

const img = (f: string) => `/images/courses/${f}`;

const baseInclusions = [
  "Daily yoga classes",
  "Mat & all props",
  "Accommodation",
  "Three sattvic meals daily",
  "Yoga Nidra & prenatal workshops",
  "Pool, sauna & gym",
  "Books & manuals",
  "Meditation workshops",
  "Beach day retreat",
  "Ice bath experience",
  "Movie nights",
  "Adventures",
];

const workshops = {
  title: "Special Workshops",
  items: [
    "Shavasana & Yoga Nidra",
    "Active & passive meditation, Trataka",
    "Prenatal & postnatal yoga",
    "Ice bath: cold exposure & breath control",
    "Beach day & nature practice",
  ],
};

export const courses: Course[] = [
  {
    slug: "100-hour",
    path: "/100-hour-yin-yoga-teacher-training-in-bali/",
    hours: "50 | 100",
    name: "50 | 100 Hour Yin YTT",
    title: "50 | 100 Hour Yin Yoga Teacher Training in Bali",
    seoTitle: "100 Hour Yoga Teacher Training Bali | Yin Yoga Certification",
    description:
      "Yoga Alliance YACEP 50 and 100 hour Yin Yoga teacher training in Bali. Meridians, fascia, TCM and the art of stillness — residential with meals.",
    intro: "A deep dive into authentic Yin — its therapeutic power, meridian wisdom and the art of holding space.",
    style: "Yin Yoga",
    duration: "6–12 Days",
    level: "Beginner to Intermediate",
    certification: "YACEP 50 / 100",
    badge: "/images/brand/YACEP-Logo-copy-Malo.jpg",
    card: img("IMG_3671.jpg"),
    hero: [img("IMG_3176.jpg"), img("DSC_6327.jpg"), img("IMG_3307-2.jpg")],
    images: { curriculum: img("IMG_3185.jpg"), schedule: img("IMG_2547.jpg"), faq: img("IMG_3312.jpg"), cta: img("IMG_3679.jpg") },
    videos: ["1v7hxlqfrak", "gS1Lke3tCm4"],
    facts: [
      { label: "Level", value: "Beginner to Intermediate" },
      { label: "Style", value: "Yin Yoga" },
      { label: "Duration", value: "100h: 12 days · 50h: 6 days" },
      { label: "Format", value: "Residential with meals" },
      { label: "Language", value: "English" },
      { label: "Certificate", value: "Yoga Alliance YACEP" },
    ],
    takeaways: [
      "Yin philosophy & foundations",
      "Anatomy, fascia & energetic pathways",
      "Traditional Chinese Medicine & meridians",
      "Postures with props & modifications",
      "Sequencing, cueing, theming & holding space",
      "Breathwork, mindfulness & meditation",
      "Trauma-informed, individual approach",
      "A sustainable personal practice",
    ],
    inclusions: baseInclusions,
    eligibility: "Open to everyone — no prior experience needed. Perfect if you are drawn to slowing down and stillness.",
    curriculum: [
      { title: "Daily Practice", items: ["Morning sadhana: meditation, pranayama, gentle movement", "Evening Yin: long holds for fascia, meridians & stillness"] },
      { title: "Teaching & Sequencing", items: ["Build Yin sequences step by step", "Voice, cueing & class structure", "Lead real classes with feedback"] },
      {
        title: "Asana Clinic, Therapy & TCM",
        items: [
          "Functional approach & mindful use of props",
          "Skeletal variation, compression vs tension",
          "Meridians, Qi flow, organs & elements",
          "Nervous system, stress & emotional release",
          "Injury prevention & recovery",
        ],
      },
      workshops,
      { title: "Energetics of Yin & Yang", items: ["Yin & Yang in Chinese philosophy", "The meridian system in practice", "Breathwork for energy flow"] },
    ],
    schedule: [
      { time: "06:30", activity: "Morning Sadhana" },
      { time: "08:00", activity: "Homemade breakfast" },
      { time: "10:00", activity: "Philosophy · TCM · Anatomy" },
      { time: "11:30", activity: "Yoga Lab: Yin · Restorative · Somatic" },
      { time: "13:30", activity: "Nourishing lunch" },
      { time: "15:30", activity: "Postural Lab" },
      { time: "17:00", activity: "Yin class & meditation" },
      { time: "19:00", activity: "Dinner" },
      { time: "20:00", activity: "Peaceful evening & discussions" },
    ],
    fees: { private: 1550, shared: 1330 },
    batchGroups: [
      {
        label: "100 Hour Yin YTT",
        batches: [
          { start: "2026-04-14", end: "2026-04-25", seats: "3 seats left", private: 1550, shared: 1330 },
          { start: "2026-07-14", end: "2026-07-25", seats: "7 seats left", private: 1550, shared: 1330 },
          { start: "2026-10-07", end: "2026-10-18", seats: "7 seats left", private: 1550, shared: 1330 },
        ],
      },
      {
        label: "50 Hour Yin YTT",
        batches: [
          { start: "2026-02-03", end: "2026-02-08", seats: "3 seats left", private: 1100, shared: 880 },
          { start: "2026-03-10", end: "2026-03-16", seats: "7 seats left", private: 1100, shared: 880 },
          { start: "2026-04-28", end: "2026-05-03", seats: "7 seats left", private: 1100, shared: 880 },
          { start: "2026-06-09", end: "2026-06-14", seats: "7 seats left", private: 1100, shared: 880 },
          { start: "2026-09-25", end: "2026-09-30", seats: "7 seats left", private: 1100, shared: 880 },
          { start: "2026-11-18", end: "2026-11-23", seats: "7 seats left", private: 1100, shared: 880 },
        ],
      },
    ],
  },
  {
    slug: "200-hour",
    path: "/200-hour-yin-yang-yoga-teacher-training-in-bali/",
    hours: "200",
    name: "200 Hour Yin & Yang YTT",
    title: "200 Hour Yin Yang Yoga Teacher Training in Bali",
    seoTitle: "200 hr Yoga Teacher Training Bali | Yin & Yang Certification",
    description:
      "Yoga Alliance RYT-200 Yin & Yang yoga teacher training in Bali. 21 days of Vinyasa, Hatha, Yin, anatomy, TCM and teaching practice.",
    intro: "Meditative Yin meets dynamic Yang — a 21-day foundation designed by specialists in anatomy, TCM and therapy.",
    style: "Yin & Yang Yoga",
    duration: "21 Days",
    level: "Beginner to Intermediate",
    certification: "RYT-200",
    badge: "/images/brand/RYS-200.jpg",
    card: img("IMG_3474.jpg"),
    hero: [img("IMG_2547.jpg"), img("IMG_3474.jpg"), img("IMG_3322.jpg")],
    images: { curriculum: img("IMG_1942.jpg"), schedule: img("IMG_3176.jpg"), faq: img("IMG_3185.jpg"), cta: img("IMG_3307-2.jpg") },
    videos: ["1v7hxlqfrak", "gS1Lke3tCm4"],
    facts: [
      { label: "Level", value: "Beginner to Intermediate" },
      { label: "Style", value: "Multi-style Yin & Yang" },
      { label: "Duration", value: "21 days" },
      { label: "Format", value: "Residential with meals" },
      { label: "Language", value: "English" },
      { label: "Certificate", value: "Yoga Alliance RYT-200" },
    ],
    takeaways: [
      "A foundation in Yin and dynamic Yang",
      "Anatomy, fascia & skeletal variation",
      "Philosophy, TCM & energetic anatomy",
      "Sequencing for active & passive classes",
      "Props, alignment & the rebound effect",
      "Pranayama, meditation & mindfulness",
      "Meridians, elements & Yin/Yang balance",
      "Find your own voice in teaching labs",
    ],
    inclusions: baseInclusions.map((i) => (i === "Mat & all props" ? "Props & Shatkarma kit" : i)),
    eligibility: "No experience needed — just commitment, curiosity and an open heart.",
    curriculum: [
      { title: "Daily Practice", items: ["Yang: Vinyasa, Hatha & Iyengar-style alignment", "Yin: long holds for fascia, meridians & stillness"] },
      { title: "Teaching & Sequencing", items: ["Build Yin & Yang sequences", "Voice, cueing & class structure", "Lead real classes with feedback"] },
      { title: "Posture Clinics & Therapy", items: ["Alignment workshops with props", "Skeletal variation & adapting poses", "Injury prevention, healing & recovery"] },
      workshops,
      { title: "Energetics of Yin & Yang", items: ["Masculine & feminine energies", "Meridians & chakras", "Breathwork for energy flow"] },
    ],
    schedule: [
      { time: "06:00", activity: "Yang flow & pranayama" },
      { time: "08:00", activity: "Ayurvedic breakfast" },
      { time: "10:00", activity: "Philosophy · TCM · Anatomy" },
      { time: "11:30", activity: "Yoga Lab: Vinyasa · Hatha · Yin · Therapy" },
      { time: "13:30", activity: "Ayurvedic lunch" },
      { time: "15:30", activity: "Sequencing & Postural Lab" },
      { time: "17:00", activity: "Yin yoga & meditation" },
      { time: "19:00", activity: "Dinner" },
      { time: "20:00", activity: "Peaceful evening & discussions" },
    ],
    fees: { private: 2550, shared: 2330 },
    batchGroups: [
      {
        label: "200 Hour Yin & Yang YTT",
        batches: [
          { start: "2026-02-10", end: "2026-03-02", seats: "3 seats left", private: 2550, shared: 2330 },
          { start: "2026-03-20", end: "2026-04-09", seats: "3 seats left", private: 2550, shared: 2330 },
          { start: "2026-06-16", end: "2026-07-06", seats: "Filling fast", private: 2550, shared: 2330 },
          { start: "2026-09-01", end: "2026-09-21", seats: "7 seats left", private: 2550, shared: 2330 },
          { start: "2026-10-21", end: "2026-11-10", seats: "6 seats left", private: 2550, shared: 2330 },
        ],
      },
    ],
    curriculumUrl: "https://drive.google.com/drive/folders/1sZBEEk38PPmNshsaEusDzTI58w25Fz1m",
  },
  {
    slug: "300-hour",
    path: "/300-hour-yin-yang-yoga-teacher-training-in-bali/",
    hours: "300",
    name: "300 Hour Yin & Yang YTT",
    title: "300 Hour Yin Yang Yoga Teacher Training in Bali",
    seoTitle: "300 Hour Yoga Teacher Training Bali | Yin & Yang RYT-300",
    description:
      "Advanced Yoga Alliance RYT-300 Yin & Yang teacher training in Bali. Myofascial release, five elements, yoga therapy and mentorship.",
    intro: "Beyond the basics — subtle layers, energetic awareness and the step from teacher to guide.",
    style: "Multi-style Yin & Yang",
    duration: "28 Days",
    level: "Intermediate to Advanced",
    certification: "RYT-300",
    badge: "/images/brand/RYS-300.jpg",
    card: img("IMG_3483.jpg"),
    hero: [img("IMG_3483.jpg"), img("IMG_3176.jpg"), img("DSC_6327.jpg")],
    images: { curriculum: img("IMG_1988.jpg"), schedule: img("IMG_3322.jpg"), faq: img("IMG_3474.jpg"), cta: img("IMG_3679.jpg") },
    videos: ["nEHq9vBbFSE", "1v7hxlqfrak"],
    facts: [
      { label: "Level", value: "Intermediate to Advanced" },
      { label: "Style", value: "Multi-style Yin & Yang" },
      { label: "Duration", value: "28 days" },
      { label: "Format", value: "Residential with meals" },
      { label: "Language", value: "English" },
      { label: "Certificate", value: "Yoga Alliance RYT‑300 (RYT‑500 with a 200h)" },
    ],
    takeaways: [
      "Advanced Yin & Yang integration",
      "Functional anatomy & biomechanics",
      "TCM, meridians & five-element theory",
      "Therapeutic asana clinics",
      "Intelligent sequencing & theming",
      "Mantra & subtle body awareness",
      "Somatic & trauma-informed teaching",
      "Mentorship: from teacher to guide",
    ],
    inclusions: baseInclusions.map((i) => (i === "Mat & all props" ? "Mat, props & Shatkarma kit" : i)),
    eligibility: "A completed 200 hour teacher training is required. An intensive course for committed practitioners.",
    curriculum: [
      { title: "Daily Practice", items: ["Yang: Vinyasa, Hatha & Iyengar-style alignment", "Yin: long holds for fascia, meridians & stillness"] },
      { title: "Teaching & Sequencing", items: ["Advanced sequencing & theming", "Intuitive teaching & energetic presence", "Mentored teaching practice"] },
      { title: "Posture Clinics & Therapy", items: ["Therapeutic modifications", "Yoga therapy & emotional bodywork", "Injury prevention, healing & recovery"] },
      {
        title: "Advanced Workshops",
        items: [
          "MyoYin: Yin with myofascial release",
          "Flexibility vs mobility, joint integrity",
          "Chair yoga for every age & ability",
          ...workshops.items.slice(0, 3),
        ],
      },
      { title: "Energetics of Yin & Yang", items: ["Masculine & feminine energies", "Meridians, chakras & five elements", "Pranayama & mantra"] },
    ],
    schedule: [
      { time: "06:00", activity: "Yang flow & pranayama" },
      { time: "08:00", activity: "Homemade breakfast" },
      { time: "10:00", activity: "Philosophy · TCM · Anatomy" },
      { time: "11:30", activity: "Yoga Lab: Vinyasa · Hatha · Yin · Therapy" },
      { time: "13:30", activity: "Nourishing lunch" },
      { time: "15:30", activity: "Sequencing & Alignment Lab" },
      { time: "17:00", activity: "Yin class & meditation" },
      { time: "19:00", activity: "Dinner" },
      { time: "20:00", activity: "Peaceful evening & discussions" },
    ],
    fees: { private: 3880, shared: 3550 },
    batchGroups: [
      {
        label: "300 Hour Yin & Yang YTT",
        batches: [
          { start: "2026-01-05", end: "2026-01-31", seats: "Filling fast", private: 3880, shared: 3550 },
          { start: "2026-05-05", end: "2026-05-31", seats: "6 seats left", private: 3880, shared: 3550 },
          { start: "2026-07-28", end: "2026-08-23", seats: "6 seats left", private: 3880, shared: 3550 },
          { start: "2026-11-25", end: "2026-12-21", seats: "6 seats left", private: 3880, shared: 3550 },
        ],
      },
    ],
  },
];

export const facilities = [
  "High-speed Wi-Fi",
  "Swimming pool",
  "Sauna",
  "Gym",
  "Air conditioning",
  "Private bathroom",
  "Yoga shala",
  "Chill-out area",
  "Purified water",
  "24/7 medical support",
];

export const rooms = [
  {
    name: "Private Room",
    note: "Your own space with AC, private bathroom and pool access.",
    images: [
      "/images/rooms/Yin_Yoga_School_Bali_Private_Room_01.jpg",
      "/images/rooms/Yin_Yoga_School_Bali_Private_Room_03.jpg",
      "/images/rooms/Yin_Yoga_Bali_Accomodation_02.jpg",
    ],
  },
  {
    name: "Twin Shared Room",
    note: "Share with a fellow student — same comfort, lighter fee.",
    images: [
      "/images/rooms/Yin_Yoga_School_Bali_Double_Room_01.jpg",
      "/images/rooms/Yin_Yoga_School_Bali_Double_Room_03.jpg",
      "/images/rooms/Yin_Yoga_Bali_Accomodation_03.jpg",
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug)!;
