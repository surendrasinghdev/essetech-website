import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to `out/`,
// which can be uploaded to Hostinger or served by GitHub Pages as-is.
// NEXT_PUBLIC_BASE_PATH is only set for GitHub Pages project sites
// (e.g. "/essetech-website"); leave it empty for a root domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
  // cacheComponents / partialPrefetching are not supported with
  // `output: 'export'` (see node_modules/next/dist/docs/app/guides/static-exports.md).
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
