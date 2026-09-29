// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.trishakthibyarg.com',
  trailingSlash: 'ignore',
  // Pages from the 2023 site, so old links and search results still land.
  redirects: {
    '/about': '/studio/',
    '/gallery': '/work/',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
  image: {
    layout: 'constrained',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
