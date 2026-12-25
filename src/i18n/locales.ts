import { siteConfig } from '../../site.config';

/**
 * All site languages. To add one: add an entry here, a `ui/<code>.json` file
 * and the translated content. No component needs changing.
 *
 * A `draft` language shows up in `npm run dev` but not in the published build.
 * A `live` language must be complete, or the build fails.
 */
export interface Locale {
  code: string;
  /** The language's own name for itself, shown in the switcher. */
  name: string;
  dir: 'ltr' | 'rtl';
  status: 'live' | 'draft';
}

export const locales: Locale[] = [
  { code: 'en', name: 'English', dir: 'ltr', status: 'live' },
  { code: 'uk', name: 'Українська', dir: 'ltr', status: 'live' },
];

/** The default language: the build checks every other language against it. */
export const defaultLocale = 'en';

/** The languages included in this build. */
export const activeLocales = locales.filter(
  ({ status }) => status === 'live' || siteConfig.includeDrafts,
);
