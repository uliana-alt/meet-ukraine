import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { siteConfig } from './site.config';

export default defineConfig({
  site: siteConfig.url,
  base: siteConfig.base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
