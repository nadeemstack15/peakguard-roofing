import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 13 Dec 2026 keyword-plan merges: old URLs permanently redirect (301)
  // to the page that now carries their content.
  async redirects() {
    return [
      {
        source: "/services/roof-installation",
        destination: "/services/roof-replacement",
        statusCode: 301,
      },
      {
        source: "/services/wind-damage-roof-repair",
        destination: "/services/storm-damage-roof-repair",
        statusCode: 301,
      },
      {
        source: "/residential-roofing",
        destination: "/",
        statusCode: 301,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
