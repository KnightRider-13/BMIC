import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Classes are on the events page. Each class still has its own page, /classes/1.
  redirects: async () => [{ source: "/classes", destination: "/events#classes", permanent: false }],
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

// Gives `next dev` a local copy of the database.
initOpenNextCloudflareForDev();
