import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    /**
     * Portraits are served with a version query so that replacing a file in
     * place busts both the optimiser cache and the browser cache. Next refuses
     * unlisted query strings on local images, so each pattern is declared here.
     * Add an entry when a new portrait is introduced.
     */
    localPatterns: [
      { pathname: "/andy-sutherland.jpeg", search: "?v=2" },
      { pathname: "/brad-hocking.jpeg", search: "?v=2" },
      { pathname: "/dylan-behrmann.jpeg", search: "?v=2" },
      { pathname: "/ifs-copper-leaf.png", search: "" },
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
