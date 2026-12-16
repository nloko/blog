// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  base: '/blog',
  site: 'https://nloko.ca',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
  redirects: {
    // Old Jekyll URLs from the blog.nloko.ca / www.nloko.ca/blog days
    '/blog': '/',
    '/blog/about': '/about',
    '/blog/contact': '/about',
  },
});
