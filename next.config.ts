import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Enables Cloudflare bindings (e.g. Images) during `next dev`;
// a no-op outside development and in other environments.
initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching are intentionally OFF:
  // they can hang the Cloudflare Workers runtime under OpenNext
  // (known upstream issue). This app uses Suspense boundaries but no
  // 'use cache' directives, so nothing is lost by disabling them.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // Brand films imported from src/assets resolve to their served URL.
      "*.mp4": {
        type: "asset",
      },
    },
  },
};

export default nextConfig;
