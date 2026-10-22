export type Teacher = {
  name: string;
  role: string;
  photo: string;
  instagram: string;
  bio: string;
  credentials: string[];
};

const t = (f: string) => `/images/teachers/Yin_Yoga_School_Teacher_${f}.jpg`;

export const teachers: Teacher[] = [
  {
    name: "Maya",
    role: "Lead Yin Teacher",
    photo: t("Maya"),
    instagram: "maya.ljubek",
    bio: "Teaches Yin from raw strength and resilience — facing struggles rather than hiding from them.",
    credentials: ["1300+ training hours in India & Bali", "500h YTT, Vyasa Yoga Peeth", "Nursing degree & MA in Psychology"],
  },
  {
    name: "Pratik",
    role: "Lead Yang Teacher",
    photo: t("Pratik_Ji"),
    instagram: "pratiksah",
    bio: "Bridges modern longevity science with traditional yoga across India, the Middle East and Bali.",
    credentials: ["Master’s in Yoga", "PG Diploma in Yoga Sciences", "5000+ students since 2009", "Hatha, Vinyasa & Yoga Therapy"],
  },
  {
    name: "Olga",
    role: "Teacher, Psychologist & Health Coach",
    photo: t("Olga"),
    instagram: "olga.bnk",
    bio: "Blends psychology and body-oriented therapy into classes that are journeys within.",
    credentials: ["800+ hours of certified training", "Degree in Psychology", "Trained in Rishikesh ashrams"],
  },
  {
    name: "Alberto",
    role: "Multi-style Teacher",
    photo: t("Alberto"),
    instagram: "muditayog",
    bio: "Believes yoga is for everyone — from Power and Vinyasa to Yin and Restorative.",
    credentials: ["Yoga Alliance certified", "Pranayama, alignment & adjustments", "Practice across Australia, NZ, Asia & India"],
  },
  {
    name: "Paolo",
    role: "Lead Anatomy Teacher",
    photo: t("Paolo"),
    instagram: "paolo_meneghiniyoga",
    bio: "Brings anatomy to life with an engaging, hands-on style across every training.",
    credentials: ["Vinyasa & Yin background", "Trained in India & Bali", "Pranayama, restorative & meditation"],
  },
];

export type Testimonial = { name: string; course: string; photo: string; quote: string };

export const testimonials: Testimonial[] = [
  {
    name: "Muriel",
    course: "YTT Attendee",
    photo: "/images/testimonials/Yin_Yoga_Bali_Students_Testimonail_01.jpg",
    quote: "An amazing experience! Maya and Pratik are very knowledgeable and create a lovely atmosphere. The food and place are super nice.",
  },
  {
    name: "Cato",
    course: "YTT Attendee",
    photo: "/images/testimonials/Yin_Yoga_Bali_Students_Testimonail_02.jpg",
    quote: "I get so many compliments that people LOVE the style of Yin I teach — and that is all thanks to the amazing teacher you are.",
  },
  {
    name: "Inci",
    course: "YTT Attendee",
    photo: "/images/testimonials/Yin_Yoga_Bali_Students_Testimonail_03.jpg",
    quote: "Not an ordinary training. Creatively designed, personalised, with real one-to-one teacher–student time.",
  },
];
