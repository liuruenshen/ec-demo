import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  distDir: 'build', // Changes the build output directory to `build`
  typedRoutes: true, // Enables typed routes for better type safety
  typescript: {
    tsconfigPath: 'tsconfig.app.json', // Specifies the path to the TypeScript configuration file
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
};

export default nextConfig;
