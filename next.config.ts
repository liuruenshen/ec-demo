import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: true, // Enables typed routes for better type safety
  typescript: {
    tsconfigPath: 'tsconfig.app.json', // Specifies the path to the TypeScript configuration file
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
  output: 'standalone',
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
