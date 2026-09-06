import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Retired public Blob images must not be served through the image optimizer.
  images: { remotePatterns: [], localPatterns: [] },
  outputFileTracingExcludes: { "/*": ["./suspended-site/**/*"] },
};

export default nextConfig;
