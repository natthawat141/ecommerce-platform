import type { NextConfig } from 'next';

const vendureOrigin = process.env['VENDURE_URL'] ?? 'http://localhost:3000';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  transpilePackages: [
    '@vmi/bank-integration',
    '@vmi/commerce-client',
    '@vmi/contracts',
    '@vmi/design-tokens',
  ],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async rewrites() {
    return [
      {
        source: '/shop-api',
        destination: `${vendureOrigin}/shop-api`,
      },
      {
        source: '/assets/:path*',
        destination: `${vendureOrigin}/assets/:path*`,
      },
    ];
  },
};

export default nextConfig;
