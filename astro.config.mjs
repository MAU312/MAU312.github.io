// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mau312.github.io',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['es'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
});
