import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // Outputs a Single-Page Application (SPA)
  distDir: 'build', // Changes the build output directory to `build`
  experimental: {
    typedRoutes: true, // Enables typed routes for better type safety
  },
  typescript: {
    tsconfigPath: 'tsconfig.app.json', // Specifies the path to the TypeScript configuration file
  },
};

export default nextConfig;
