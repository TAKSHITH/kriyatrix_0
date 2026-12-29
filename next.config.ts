import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev server only: allow testing on a phone/tablet over the local network
  // (e.g. http://192.168.1.20:3000). Private address ranges only; no effect in production.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Illustrative stock photos. Replace with local /public images when real project photos are available.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "images.pexels.com", pathname: "/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
