import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the project root to this folder so a stray package-lock.json higher up
  // (e.g. in the user's home folder) isn't mistaken for the workspace root.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
