import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ignore ESLint during builds for hackathon speed
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Ignore TypeScript errors during builds for hackathon speed
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
