import fs from 'node:fs';
import path from 'node:path';
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

const hasWayfinderPackage = fs.existsSync(
  path.resolve(__dirname, 'vendor/laravel/wayfinder')
);
const skipWayfinder =
  process.env.SKIP_WAYFINDER === 'true' || !hasWayfinderPackage;

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/css/app.css', 'resources/js/app.tsx'],
      ssr: 'resources/js/ssr.tsx',
      refresh: true,
    }),
    react(),
    tailwindcss(),
    ...(skipWayfinder ? [] : [wayfinder({ formVariants: true })]),
  ],
  esbuild: {
    jsx: 'automatic',
  },
});