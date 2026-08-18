import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    instantInsights: {
      // Client-driven app (localStorage demo auth + client-side Supabase):
      // only validate segments that explicitly opt in via `instant`.
      validationLevel: "manual-warning",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
  typescript: {
    // Type checking runs via the TypeScript 7 CLI in the `typecheck` script
    // (npm run build = typecheck && next build). Skip Next's built-in check,
    // which would use the TypeScript 6 JavaScript API.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
