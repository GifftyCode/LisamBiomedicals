import type { NextConfig } from "next";

// Static export: the site is built to /out and uploaded to Namecheap cPanel (Apache).
// Dynamic features (cart, Paystack, bookings, tracking) talk to a PHP API on the same host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Replaced with a build-time optimizer when we add the image pipeline.
    unoptimized: true,
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
