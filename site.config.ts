/**
 * The only place for the site's name and address.
 * The deploy workflow overrides `url` and `base` with the real GitHub Pages values.
 */
export const siteConfig = {
  // TODO: working name, not decided yet.
  name: 'Meet Ukraine',
  // TODO: replace once the domain is decided.
  url: process.env.SITE_URL || 'https://example.com',
  base: process.env.BASE_PATH || '/',
  // TODO: set to true at launch, so search engines can list the site.
  indexable: false,
  /** Shows draft languages and draft texts. Never set this for the published site. */
  includeDrafts: process.env.INCLUDE_DRAFTS === 'true',
};
