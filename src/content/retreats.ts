import { formatPrice } from "@/lib/dates";

export type Retreat = {
  slug: string;
  path: string;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  location: string;
  duration: string;
  /** Formatted lowest package price, e.g. "€3,200"; derived from `packages`. */
  fromPrice: string;
  /** Shown beside every price, so € and $ retreats can't be confused. */
  currency: "EUR" | "USD";
  dates: { start: string; end: string }[];
  /** Slideshow behind the page title. */
  hero: string[];
  /** One photo per section; none of these repeat the hero slides or package photos. */
  images: { overview: string; highlight?: string; schedule: string; cta: string };
  card: string;
  highlights: { title: string; text: string }[];
  gains?: string[];
  included: string[];
  schedule: { time: string; activity: string }[];
  /** `price` is a whole amount in `currency`; format it with formatPrice(). */
  packages: { name: string; price: number; features: string[]; images: string[] }[];
  paymentNote?: string;
  closing: string;
  closingLead?: string;
  /** Only set when the brochure is specific to this retreat. */
  brochureUrl?: string;
};

const r = (f: string) => `/images/retreats/${f}`;

/** Derive the "From" price from the cheapest package so the two can't drift apart. */
const withFrom = (x: Omit<Retreat, "fromPrice">): Retreat => ({ ...x, fromPrice: formatPrice(Math.min(...x.packages.map((p) => p.price)), x.currency) });
const brochureUrl = "https://drive.google.com/file/d/1w4Q-LA7AOkE_8xyFw7dPToVsMJs6_nhj/view?usp=drivesdk";

const schedule = [
  { time: "07:00", activity: "Herbal tea & detox" },
  { time: "07:30", activity: "Sunrise flow: Hatha & breathwork" },
  { time: "09:00", activity: "Gourmet breakfast" },
  { time: "10:30", activity: "Guided cultural & nature exploration" },
  { time: "13:00", activity: "Lunch" },
  { time: "15:00", activity: "Leisure & wellness" },
  { time: "17:00", activity: "Sunset tea or cacao ceremony" },
  { time: "18:00", activity: "Yin yoga & sound healing journey" },
  { time: "20:00", activity: "Candlelit dinner" },
  { time: "21:30", activity: "Stargazing & guided meditation" },
];

export const retreats: Retreat[] = [
  withFrom({
    slug: "mindfulness",
    path: "/8-day-yoga-mindfulness-retreat/",
    name: "8-Day Croatia Yoga & Mindfulness Retreat",
    title: "8-Day Exclusive Luxury Yoga & Mindfulness Retreat",
    seoTitle: "8-Day Luxury Yoga & Mindfulness Retreat in Croatia",
    description:
      "An exclusive 8-day luxury yoga and mindfulness retreat in a private seaside villa in Tribalj, Croatia — yoga, meditation, gourmet food and culture.",
    intro: "Eight days of yoga, meditation and mindful living in a private villa above the Adriatic.",
    location: "Tribalj, Croatia",
    duration: "8 Days",
    currency: "EUR",
    dates: [{ start: "2025-10-11", end: "2025-10-18" }],
    hero: [r("Yin_Yoga_Bali_8_Day_Retreat_01.jpg"), r("Yin_Yoga_Bali_8_Day_Retreat_05.jpg")],
    images: {
      overview: r("Yin_Yoga_Bali_8_Day_Retreat_02.jpg"),
      highlight: r("Yin_Yoga_Bali_8_Day_Retreat_10.jpg"),
      schedule: r("Yin_Yoga_Bali_8_Day_Retreat_08.jpg"),
      cta: r("Yin_Yoga_Bali_8_Day_Retreat_11.jpg"),
    },
    card: r("Yin_Yoga_Bali_8_Day_Retreat_02.jpg"),
    highlights: [
      { title: "Limited guests", text: "An intimate, exclusive group." },
      { title: "Private villa", text: "Overlooking the Adriatic coast." },
      { title: "International teachers", text: "Daily sessions with renowned instructors." },
      { title: "Farm-to-table", text: "Organic vegetarian gourmet cuisine." },
      { title: "Local guides", text: "Private cultural exploration." },
      { title: "VIP wellness", text: "Ayurvedic massage & spa therapies." },
      { title: "Seamless travel", text: "Private airport transfers & concierge." },
    ],
    included: [
      "7 nights in a premium suite",
      "3 gourmet vegetarian meals daily",
      "Morning & evening yoga",
      "Tea & cacao ceremony",
      "Sound healing & Yoga Nidra",
      "Indoor & outdoor private shala",
      "Ayurvedic massage",
      "Cultural immersion",
    ],
    schedule,
    packages: [
      { name: "The Heaven Package", price: 3200, features: ["Deluxe suite", "All activities & dining", "Exploration & wellness"], images: [r("Yin_Yoga_Bali_8_Day_Retreat_07.jpg")] },
      { name: "The Deluxe Package", price: 3600, features: ["Deluxe suite with balcony", "All activities & dining", "Exploration & wellness"], images: [r("Yin_Yoga_Bali_8_Day_Retreat_09.jpg")] },
      { name: "The Premium Package", price: 3800, features: ["Premium king-size suite", "Ayurvedic massage & exclusive spa", "All activities & dining"], images: [r("Yin_Yoga_Bali_8_Day_Retreat_04.jpg")] },
    ],
    paymentNote: "20% deposit secures your place · 5% off when paid in full at booking.",
    closing: "Recharge, realign and rediscover yourself.",
    brochureUrl,
  }),
  withFrom({
    slug: "shakti",
    path: "/transformational-womens-yoga-retreat-in-bali/",
    name: "Awakening Shakti Women’s Retreat",
    title: "Transformational Women’s Retreat: Awakening Shakti",
    seoTitle: "Transformational Women’s Yoga Retreat in Bali | Awakening Shakti",
    description:
      "A 7-day women’s yoga retreat in Ubud, Bali. Kundalini, sound healing, Melukat ceremony, ecstatic dance and sacred rituals to awaken Shakti.",
    intro: "Seven days in Ubud to release the past, awaken your Shakti and reconnect with your feminine nature.",
    location: "Ubud, Bali",
    duration: "7 Days",
    currency: "USD",
    dates: [],
    hero: [r("Yin_Yoga_Bali_Yoga_Retreat_03-1.jpg")],
    images: {
      overview: r("Yin_Yoga_Bali_Yoga_Retreat_02.jpg"),
      schedule: r("Yin_Yoga_Bali_Yoga_Retreat_06.jpg"),
      cta: r("Yin_Yoga_Bali_Yoga_Retreat_05.jpg"),
    },
    card: r("Yin_Yoga_Bali_Yoga_Retreat_03-1.jpg"),
    highlights: [
      { title: "Expert guidance", text: "International women’s-retreat leader with psychology training." },
      { title: "Sacred Ubud", text: "A private retreat centre in Bali’s spiritual heart." },
      { title: "Nourishing food", text: "Three vegetarian meals from local ingredients." },
      { title: "Kundalini & meditation", text: "Cleansing practices and reflection." },
      { title: "Women’s rituals", text: "Kirtan, ecstatic dance, sound healing, Melukat, art therapy." },
      { title: "Sacred Bali", text: "Waterfalls, temples, rice terraces & ocean." },
    ],
    gains: ["Release old patterns & limiting beliefs", "Awaken Shakti — feminine strength & creativity", "Deepen intuition & inner wisdom", "Live with harmony, love & inspiration"],
    included: [
      "7 nights in a premium suite",
      "3 vegetarian meals daily",
      "Morning & evening yoga",
      "Tea & cacao ceremony",
      "Sound healing & Yoga Nidra",
      "Indoor & outdoor shala",
      "Ayurvedic massage",
      "Cultural immersion",
    ],
    schedule,
    packages: [
      { name: "Single Occupancy", price: 1700, features: ["Private room", "All activities & meals", "Ceremonies & excursions"], images: ["/images/rooms/Yin_Yoga_School_Bali_Private_Room_04.jpg"] },
      { name: "Double Sharing", price: 2300, features: ["Shared room for two", "All activities & meals", "Ceremonies & excursions"], images: ["/images/rooms/Yin_Yoga_School_Bali_Double_Room_02.jpg"] },
    ],
    closing: "Awaken your Shakti in Bali.",
    closingLead: "Let the magic of Bali and ancient wisdom guide you toward healing and empowerment.",
  }),
];

export const getRetreat = (slug: string) => retreats.find((x) => x.slug === slug)!;
