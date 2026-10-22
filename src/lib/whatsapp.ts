import { site } from "@/content/site";

export const whatsappUrl = (message = "Hello Yin Yoga Bali! I'd love to know more about your trainings.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const mailtoUrl = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
