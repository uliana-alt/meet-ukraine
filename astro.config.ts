import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import trailingSlash from './integrations/trailing-slash';
import translations from './integrations/translations';
import unusedImages from './integrations/unused-images';
import { siteConfig } from './site.config';
import { activeLocales, defaultLocale, locales } from './src/i18n/locales';

const rootPage = new URL(siteConfig.base.replace(/\/*$/, '/'), siteConfig.url)
  .href;
const codes = activeLocales.map(({ code }) => code);

/**
 * Kept in the project, so that a build never depends on another server.
 * A browser downloads only the parts a page needs. The ranges come from the
 * `@fontsource/arsenal` package, like the files.
 */
const arsenalParts: Record<string, [string, ...string[]]> = {
  latin: [
    'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  ],
  'latin-ext': [
    'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
  ],
  cyrillic: ['U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'],
};
const arsenal = Object.entries(arsenalParts).flatMap(([part, unicodeRange]) =>
  (
    [
      [400, 'normal'],
      [400, 'italic'],
      [700, 'normal'],
    ] as const
  ).map(([weight, style]) => ({
    weight,
    style,
    unicodeRange,
    src: [`./src/assets/fonts/arsenal/${part}-${weight}-${style}.woff2`] as [
      string,
    ],
  })),
);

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
  // Astro copies these fonts to the site, so no visitor's browser talks to another company.
  fonts: [
    {
      name: 'KyivType Titling',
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
      name: 'Arsenal',
      cssVariable: '--font-arsenal',
      provider: fontProviders.local(),
      options: {
        variants: arsenal as [(typeof arsenal)[0], ...typeof arsenal],
      },
    },
  ],
  integrations: [
    trailingSlash(),
    translations(locales, defaultLocale),
    unusedImages(),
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
