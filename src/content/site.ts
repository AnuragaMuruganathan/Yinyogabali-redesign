export const site = {
  name: "Yin Yoga Bali",
  legalName: "Yin Yoga Bali School & Wellness",
  url: "https://yinyogabali.com",
  tagline: "We empower yoga enthusiasts to become certified teachers and help yoga teachers elevate their practice.",
  description:
    "Yoga Alliance certified yoga school in Bali offering 50, 100, 200 and 300 hour Yin & Yang yoga teacher trainings and retreats.",
  email: "info@yinyogabali.com",
  phone: "+62 822-6646-8238",
  phoneHref: "tel:+6282266468238",
  whatsapp: "6282266468238",
  address: {
    short: "Bona Village Inn, Bali 80581, Indonesia",
    full: "Bona Village Inn, Bona, Blahbatuh, Gianyar Regency, Bali 80581, Indonesia",
    mapUrl: "https://g.co/kgs/Daf1aTj",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39766.17009517121!2d115.30428619520295!3d-8.566764676902661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd215143db038fd%3A0xe07d1691f1fbd329!2sYin%20Yoga%20Bali%20School%20%26%20Wellness!5e0!3m2!1sen!2sin!4v1741445308075!5m2!1sen!2sin",
    geo: { lat: -8.566764676902661, lng: 115.30428619520295 },
  },
  instagram: { handle: "@yinyogabalischool", url: "https://www.instagram.com/yinyogabalischool" },
  applyPath: "/yoga-teacher-training-registration-form/",
  stats: [
    { value: 5, suffix: "+", label: "Teachers" },
    { value: 12, suffix: "+", label: "Years teaching" },
    { value: 200, suffix: "+", label: "Happy students" },
  ],
  badges: [
    { src: "/images/brand/RYS-200.jpg", alt: "Yoga Alliance Registered Yoga School 200" },
    { src: "/images/brand/RYS-300.jpg", alt: "Yoga Alliance Registered Yoga School 300" },
    { src: "/images/brand/YACEP-Logo-copy-Malo.jpg", alt: "Yoga Alliance Continuing Education Provider" },
  ],
} as const;

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note?: string }[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Courses",
    href: "/200-hour-yin-yang-yoga-teacher-training-in-bali/",
    children: [
      { label: "50 | 100 Hour Yin YTT", href: "/100-hour-yin-yoga-teacher-training-in-bali/", note: "6–12 days · Beginner+" },
      { label: "200 Hour Yin & Yang YTT", href: "/200-hour-yin-yang-yoga-teacher-training-in-bali/", note: "21 days · RYT-200" },
      { label: "300 Hour Yin & Yang YTT", href: "/300-hour-yin-yang-yoga-teacher-training-in-bali/", note: "28 days · RYT-300" },
    ],
  },
  {
    label: "Retreats",
    href: "/transformational-womens-yoga-retreat-in-bali/",
    children: [
      { label: "8-Day Croatia Yoga & Mindfulness Retreat", href: "/8-day-yoga-mindfulness-retreat/", note: "Croatia · Luxury villa" },
      { label: "Awakening Shakti Women’s Retreat", href: "/transformational-womens-yoga-retreat-in-bali/", note: "Ubud · 7 days" },
    ],
  },
  {
    label: "About",
    href: "/about-yin-yoga-bali/",
    children: [
      { label: "Our School", href: "/about-yin-yoga-bali/" },
      { label: "Meet the Team", href: "/meet-the-team/" },
      { label: "Testimonials", href: "/testimonials/" },
      { label: "FAQs", href: "/faqs/" },
    ],
  },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact-us/" },
];

export const videos = [
  { id: "1v7hxlqfrak", title: "Why Yin Yoga?" },
  { id: "nEHq9vBbFSE", title: "300 h Yin & Yang YTT" },
  // YouTube title "Yin Yoga For Season of Spring"; its poster frame is the Somatic Touch (Liver) sequence.
  { id: "gS1Lke3tCm4", title: "Yin Yoga for Spring: Somatic Touch" },
  { id: "fiOVe2TabmM", title: "Student Stories" },
] as const;

export const values = ["Authenticity", "Professionalism", "Transformation", "Community"] as const;
