import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const config: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  poweredByHeader: false,
  // Bound build workers for Hostinger’s shared build environment.
  experimental: { cpus: 2 },
  images: { formats: ["image/avif", "image/webp"] },
};

export default withNextIntl(config);
