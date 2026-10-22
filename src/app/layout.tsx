import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { courses } from "@/content/courses";
import { retreats } from "@/content/retreats";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { JsonLd, localBusinessLd } from "@/lib/seo";

const canela = localFont({
  src: "../fonts/Canela-Light.woff2",
  weight: "300",
  style: "normal",
  variable: "--font-canela",
  display: "swap",
  fallback: ["Iowan Old Style", "Georgia", "serif"],
});

const outfit = localFont({
  src: "../fonts/Outfit-Variable.woff2",
  weight: "100 900",
  variable: "--font-outfit",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Yoga School in Bali | Yin Yoga Bali School & Wellness", template: "%s | Yin Yoga Bali" },
  description: site.description,
  icons: { icon: "/images/brand/icon-512px.png", apple: "/images/brand/icon-512px.png" },
  openGraph: { siteName: site.name, locale: "en_US", type: "website", images: [{ url: "/images/courses/IMG_2547.jpg" }] },
};

// Programme page path → `?course=` value, so the header's Apply link keeps the programme selected.
const programPaths = Object.fromEntries([...courses, ...retreats].map((p) => [p.path, p.slug]));

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${canela.variable} ${outfit.variable}`}>
      <body>
        <a href="#main" className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        <SmoothScroll />
        <Header programPaths={programPaths} />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <JsonLd data={localBusinessLd} />
      </body>
    </html>
  );
}
