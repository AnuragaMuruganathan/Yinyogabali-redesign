import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMeta({
  title,
  description,
  path,
  image = "/images/courses/IMG_2547.jpg",
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Use the title as-is instead of appending " | Yin Yoga Bali". */
  absolute?: boolean;
}): Metadata {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, images: [{ url: image }], type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: site.legalName,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  image: `${site.url}/images/courses/IMG_2547.jpg`,
  logo: `${site.url}/images/brand/yoga-logo-120px.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bona Village Inn, Bona, Blahbatuh",
    addressLocality: "Gianyar",
    addressRegion: "Bali",
    postalCode: "80581",
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
  sameAs: [site.instagram.url],
};

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
