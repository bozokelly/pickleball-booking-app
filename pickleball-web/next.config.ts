import type { NextConfig } from "next";
import { billingReturnSecurityHeaders } from "./src/lib/billingReturn";

const nextConfig: NextConfig = {
  async headers() {
    return [
      ...(process.env.VERCEL_ENV === 'preview' ? [{
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      }] : []),
      {
        source: '/.well-known/apple-app-site-association',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/json',
          },
        ],
      },
      {
        source: '/billing/return',
        headers: [...billingReturnSecurityHeaders],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
    ],
  },
};

export default nextConfig;
