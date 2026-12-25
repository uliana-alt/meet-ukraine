import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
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
  // Fonts for the design directions being compared. Astro copies them to the site.
  fonts: [
    {
      name: 'KyivType Titling Black',
      cssVariable: '--font-kyiv-black',
      provider: fontProviders.local(),
      fallbacks: ['serif'],
      options: {
        variants: [
          {
            weight: 900,
            style: 'normal',
            src: ['./src/assets/fonts/kyivtype/KyivTypeTitling-Black.woff2'],
          },
        ],
      },
    },
    {
      name: 'KyivType Titling Contrast',
      cssVariable: '--font-kyiv-contrast',
      provider: fontProviders.local(),
      fallbacks: ['serif'],
      options: {
        variants: [
          {
            weight: 400,
            style: 'normal',
            src: ['./src/assets/fonts/kyivtype/KyivTypeTitling-Medium3.woff2'],
          },
        ],
      },
    },
    {
      name: 'KyivType Sans',
      cssVariable: '--font-kyiv-sans',
      provider: fontProviders.local(),
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            weight: 400,
            style: 'normal',
            src: ['./src/assets/fonts/kyivtype/KyivTypeSans-Regular.woff2'],
          },
          {
            weight: 700,
            style: 'normal',
            src: ['./src/assets/fonts/kyivtype/KyivTypeSans-Bold.woff2'],
          },
        ],
      },
    },
    {
      name: 'Arsenal',
      cssVariable: '--font-arsenal',
      provider: fontProviders.fontsource(),
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin', 'cyrillic'],
    },
  ],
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
