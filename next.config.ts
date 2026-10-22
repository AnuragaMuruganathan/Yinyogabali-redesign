import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Fewer formats, widths and qualities = fewer optimised variants cached on Vercel.
  images: {
    formats: ["image/webp"],
    qualities: [75],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400, // 31 days — photos rarely change
  },
  async redirects() {
    return [
      // Legacy WordPress (Yoast) URLs
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/category/:path*", destination: "/blog/", permanent: true },
      { source: "/author/:path*", destination: "/blog/", permanent: true },
      { source: "/blog/page/:n", destination: "/blog/", permanent: true },
      { source: "/8-day-yoga-manfulness-retreat/", destination: "/8-day-yoga-mindfulness-retreat/", permanent: true },
    ];
  },
};

export default nextConfig;
