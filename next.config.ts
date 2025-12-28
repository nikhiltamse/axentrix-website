import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Cloudflare Pages
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // Skip Sanity Studio route during static export
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
