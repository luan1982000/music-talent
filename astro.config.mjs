import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luan1982000.github.io',
  base: '/music-talent',
  trailingSlash: 'ignore',
  build: {
    assets: '_astro',
  },
});
