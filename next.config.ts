import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Recommended when deploying to Cloudflare without Vercel's Image Optimization endpoint
  images: {
    unoptimized: true,
    // Keeps your S3 bucket whitelisted if you ever turn optimization back on
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'payton-public-assets.s3.us-east-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Keeps /about, /download, and /contact URLs clean without trailing slashes
  trailingSlash: false,
};

export default nextConfig;