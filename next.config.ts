import type { NextConfig } from "next";

// Fully static site: `next build` writes plain HTML to /out,
// which Cloudflare Pages serves from its CDN. No server, no API.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export has no image server. Images in /public/images are
    // already resized WebP files, so they are served as they are.
    unoptimized: true,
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
