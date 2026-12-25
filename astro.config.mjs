// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

const EXCLUDED_SITEMAP_PATHS = [
  '/revops/',
  '/tracking/',
  '/rrssbanners/',
  '/laboratorium/',
];

// https://astro.build/config
export default defineConfig({
  site: 'https://simonhl.com',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return !EXCLUDED_SITEMAP_PATHS.some(
          (excluded) =>
            pathname === excluded ||
            pathname === excluded.slice(0, -1) ||
            pathname.startsWith(excluded),
        );
      },
    }),
    react(),
  ],

  fonts: [
      {
          provider: fontProviders.local(),
          name: 'Atkinson',
          cssVariable: '--font-atkinson',
          fallbacks: ['sans-serif'],
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/atkinson-regular.woff'],
                      weight: 400,
                      style: 'normal',
                      display: 'swap',
                  },
                  {
                      src: ['./src/assets/fonts/atkinson-bold.woff'],
                      weight: 700,
                      style: 'normal',
                      display: 'swap',
                  },
              ],
          },
      },
    ],

  vite: {
    plugins: [tailwindcss()],
  },
});