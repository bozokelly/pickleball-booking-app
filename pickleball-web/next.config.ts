import type { NextConfig } from "next";
import { billingReturnSecurityHeaders } from "./src/lib/billingReturn";

// Keep Preview available during integration. Remove this and both main
// deployment guards together only after the owner authorises publication.
if (
  process.env.VERCEL_ENV === 'production' ||
  (process.env.VERCEL === '1' && process.env.VERCEL_ENV !== 'preview') ||
  process.env.VERCEL_GIT_COMMIT_REF === 'main'
) {
  throw new Error('Public website release is on hold')
}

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
