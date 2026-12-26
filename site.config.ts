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
   * Token of Cloudflare Web Analytics. It is not a secret: every page shows it.
   * Visits are counted only on the published site. Needs `contact` and a `ready` privacy page.
   */
  analyticsToken: '',
  /** Public address for questions about privacy. */
  contact: '',
  /** Shows draft languages and draft texts. Never set this for the published site. */
  includeDrafts: process.env.INCLUDE_DRAFTS === 'true',
};
