import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  async redirects() {
    return [
      {
        source: "/studs",
        destination: "/our-coons/studs",
        permanent: true,
      },
      {
        source: "/queens",
        destination: "/our-coons/queens",
        permanent: true,
      },
      {
        source: "/graduates",
        destination: "/our-coons/graduates",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
