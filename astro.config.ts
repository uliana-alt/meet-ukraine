import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import translations from './integrations/translations';
import { siteConfig } from './site.config';
import { activeLocales, defaultLocale, locales } from './src/i18n/locales';

const rootPage = new URL(siteConfig.base.replace(/\/*$/, '/'), siteConfig.url)
  .href;
const codes = activeLocales.map(({ code }) => code);

export default defineConfig({
  site: siteConfig.url,
  base: siteConfig.base,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: codes,
    defaultLocale,
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    translations(locales, defaultLocale),
    sitemap({
      // The root page only redirects.
      filter: (page) => page !== rootPage,
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(codes.map((code) => [code, code])),
      },
    }),
  ],
});
