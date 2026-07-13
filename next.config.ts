import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ['@emotion/react', '@emotion/styled'],
  allowedDevOrigins: ['192.168.0.114'],
};

export default nextConfig;
