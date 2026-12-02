import type { NextConfig } from "next";
const config: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  poweredByHeader: false,
  // Bound build workers for Hostinger’s shared build environment.
  experimental: { cpus: 2 },
  images: { formats: ["image/avif", "image/webp"] },
};
export default config;
