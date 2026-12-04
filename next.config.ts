import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // "Bank support" was renamed: GAC reviews financial documents, it never arranges funds.
      { source: "/services/bank-support", destination: "/services/financial-document-review", permanent: true },
      { source: "/blog/bank-solvency-and-fd-explained", destination: "/blog/proof-of-funds-for-student-visa", permanent: true },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
