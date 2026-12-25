import { assertContent } from '../content';
import { activeLocales, defaultLocale, type Locale } from './locales';
import en from './ui/en.json';

export type UiKey = keyof typeof en;

const dictionaries = import.meta.glob<Partial<Record<UiKey, string>>>(
  './ui/*.json',
  { eager: true, import: 'default' },
);

export function getLocale(code: string): Locale {
  const locale = activeLocales.find((item) => item.code === code);
  if (!locale) throw new Error(`Unknown or inactive language: ${code}`);
  return locale;
}

/** Returns a function that looks up UI text, using English where a draft language has gaps. */
export function useTranslations(code: string) {
  const dictionary = dictionaries[`./ui/${code}.json`] ?? {};
  return (key: UiKey): string => dictionary[key] ?? en[key];
}

/** Every page under `[locale]` uses this to build one version per language. */
export async function localePaths() {
  await assertContent();
  return activeLocales.map(({ code }) => ({ params: { locale: code } }));
}

export { activeLocales, defaultLocale };
