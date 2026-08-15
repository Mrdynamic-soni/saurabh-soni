import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // All imagery is local and statically imported, so no remote patterns are needed.
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
};

export default nextConfig;
