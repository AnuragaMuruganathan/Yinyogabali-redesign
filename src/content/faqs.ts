export type Faq = { q: string; a: string; group: "Training" | "Stay" | "Travel & Health" | "Booking & payment" };

export const faqs: Faq[] = [
  { group: "Training", q: "Do I need prior yoga experience?", a: "Not for the 50, 100 or 200 hour trainings. The 300 hour training requires a 200 hour certification." },
  { group: "Training", q: "What style of yoga will we practise?", a: "A Yin & Yang fusion: Vinyasa, Hatha, Iyengar-inspired alignment, Yoga Therapy, Yin, breathwork, meditation and Yoga Nidra." },
  { group: "Training", q: "Will I be able to teach afterwards?", a: "Yes. Our Yoga Alliance certification lets you teach worldwide." },
  { group: "Training", q: "What is a typical day like?", a: "Practice, workshops, philosophy, meditation and hands-on teaching — plus ice bath therapy, a beach day and surprise workshops." },
  { group: "Training", q: "What makes this training unique?", a: "A holistic journey with personal mentorship, surprise workshops and meditation under the stars." },
  { group: "Training", q: "I’m not flexible or strong enough — is that okay?", a: "Absolutely. Yoga isn’t about touching your toes — we meet you exactly where you are." },
  { group: "Stay", q: "What is the accommodation like?", a: "Private and shared rooms, all with AC, private bathrooms and direct pool access." },
  { group: "Stay", q: "Is food included?", a: "Yes — three vegetarian meals a day. Vegan and other diets are catered for with advance notice." },
  { group: "Stay", q: "Will I have free time?", a: "Yes. Swim, enjoy the sauna or explore the nature around the school." },
  { group: "Stay", q: "Can I stay longer?", a: "Yes, extended stays can be arranged with advance notice." },
  { group: "Travel & Health", q: "How do I get there?", a: "We’re 15 minutes from Ubud and 10 minutes from Keramas Beach. Airport transfers on request." },
  { group: "Travel & Health", q: "Is medical support available?", a: "Yes — 24/7 medical advisory support with a registered nurse on the team. Health insurance is strongly recommended." },
  { group: "Travel & Health", q: "What should I bring?", a: "Bug spray and amenities are provided. Bring your own mat if you prefer — and an open heart." },
  { group: "Training", q: "How do I sign up?", a: "Send us a message on WhatsApp or apply online and we’ll guide you through registration." },
  // Booking & payment — mirrors src/content/policy.ts; keep the two in sync.
  { group: "Booking & payment", q: "How do I secure my place?", a: "Once you’re accepted, a non-refundable deposit of 20% of the course fee secures your place. You can pay it by PayPal or bank transfer." },
  { group: "Booking & payment", q: "When is the balance due?", a: "The remaining balance is due 4 weeks before the course starts. It is preferably paid in cash on arrival; cards carry an extra fee." },
  { group: "Booking & payment", q: "Which currencies do you accept?", a: "USD, EUR, GBP, AUD, CAD and INR." },
  { group: "Booking & payment", q: "What if I need to cancel?", a: "The deposit is non-refundable, but it can be applied to another course within 12 months of enrolment." },
  { group: "Booking & payment", q: "Can I change my dates?", a: "Yes — rescheduling is free when requested at least 4 weeks before the start date, and is valid for 12 months." },
  { group: "Booking & payment", q: "What if the school cancels?", a: "You can transfer your full payment to another date, or receive a full refund." },
];

/** The questions shown on the home page and course pages. */
export const featuredFaqs = [0, 1, 2, 3, 6, 7, 11, 13].map((i) => faqs[i]);
