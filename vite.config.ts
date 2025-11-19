/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import * as path from 'node:path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import coverageOptions from './__tests__/config/mcr.config';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  /**
   * It is easier to inspect defineConfig's argument by logging it out
   * console.log('mode', mode);
   */
  return {
    plugins: [react(), tailwindcss(), svgr()],
    publicDir: path.resolve(__dirname, './src/assets'),
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@@': path.resolve(__dirname, './__tests__'),
        '@/components': path.resolve(__dirname, './src/components'),
        '@/hooks': path.resolve(__dirname, './src/hooks'),
        '@/pages': path.resolve(__dirname, './src/pages'),
        '@/utils': path.resolve(__dirname, './src/utils'),
        '@/lib': path.resolve(__dirname, './src/lib'),
        '@/assets': path.resolve(__dirname, './src/assets'),
        '@/styles': path.resolve(__dirname, './src/styles'),
      },
    },
    server: {
      port: 5173,
      host: true, // Allow external connections (needed for Docker)
      open: true,
      allowedHosts: ['storefront.biznet.local-dev', 'erp.biznet.local-dev'],
    },
    build: {
      outDir: 'dist',
      sourcemap:
        mode !== 'production' || process.env.ENABLE_SOURCEMAP === 'true',
      minify: process.env.DISABLE_MINIFY === 'true' ? false : 'esbuild',
      assetsDir: 'assets',
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./vitest.setup.ts'],
      typecheck: {
        tsconfig: './tsconfig.vite.json',
      },
      css: true,
      include: ['__tests__/**/*.{test,spec}.{ts,tsx}'],
      exclude: ['node_modules/**'],
      testTimeout: 30000,
      coverage: {
        provider: 'custom',
        customProviderModule: 'vitest-monocart-coverage',
        coverageReportOptions: coverageOptions,
        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          '*.config.js',
          '*.config.ts',
          '*.config.mjs',
          '*.config.*.js',
          '*.config.*.ts',
          '*.config.*.mjs',
          'postcss.config.js',
          'tailwind.config.js',
          'vitest.config.ts',
          'vitest.setup.ts',
          'node_modules/**',
          'dist/**',
          '*.d.ts',
          'src/vite-env.d.ts',
        ],
      },
    },
  };
});
