// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
// Fonts (Outfit) are self-hosted from public/fonts and declared in src/styles/global.css.
export default defineConfig({
  site: 'https://jnot.net',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],

  image: {
    // Screenshots are converted to WebP at build time.
    responsiveStyles: false,
  },

  build: {
    inlineStylesheets: 'always',
  },
});
