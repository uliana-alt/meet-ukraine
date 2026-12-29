/**
 * The only place for the site's name and address.
 * The deploy workflow overrides `url` and `base` with the real GitHub Pages values.
 */
export const siteConfig = {
  name: 'Meet Ukraine',
  url: process.env.SITE_URL || 'https://meetukraine.com',
  base: process.env.BASE_PATH || '/',
  // TODO: set to true at launch, so search engines can list the site.
  indexable: false,
  /**
   * Leave empty while Cloudflare counts visits by itself, as it does for a domain
   * proxied through it. A token as well would count every visit twice.
   * Without the proxy, put the token of Cloudflare Web Analytics here.
   */
  analyticsToken: '',
  /** Public address for questions about privacy. */
  contact: 'hello@meetukraine.com',
  /** The map page. The owner hid it for now, on 29 December 2026. */
  showMap: false,
  /** Shows draft languages and draft texts. Never set this for the published site. */
  includeDrafts: process.env.INCLUDE_DRAFTS === 'true',
  /**
   * With drafts on, shows the site as it will be after this many groups of
   * `src/content/schedule.ts`: `npm run build:launch` uses 1.
   */
  previewReleases: process.env.PREVIEW_RELEASES
    ? Number(process.env.PREVIEW_RELEASES)
    : undefined,
};
