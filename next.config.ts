import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // WebP only: AVIF is slow to encode, which delays images on the first visit.
    formats: ["image/webp"],
    minimumCacheTTL: 31536000,
    qualities: [75, 85],
  },
};

export default nextConfig;
