import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  devIndicators: false,
  allowedDevOrigins: ["localhost:3002", "192.168.16.152:3002"],
};

export default nextConfig;
