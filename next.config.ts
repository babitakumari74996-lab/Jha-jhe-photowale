import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
    resolveAlias: {
      "@/*": "./src/*",
    },
  },
};

export default nextConfig;
