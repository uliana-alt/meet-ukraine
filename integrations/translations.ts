import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import type { Locale } from '../src/i18n/locales';

export interface TranslationGap {
  locale: Locale;
  problems: string[];
}

function readUi(srcDir: string, code: string): Record<string, unknown> {
  const file = join(srcDir, 'i18n/ui', `${code}.json`);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

function hasText(value: unknown): boolean {
  return typeof value === 'string' && value.trim() !== '';
}

/** Compares every language with the master language: UI text and chapter files. */
export function findTranslationGaps(
  srcDir: string,
  locales: Locale[],
  master: string,
): TranslationGap[] {
  const masterKeys = Object.keys(readUi(srcDir, master));
  const chaptersDir = join(srcDir, 'content/chapters');
  const chapterExists = (slug: string, code: string) =>
    ['md', 'mdx'].some((ext) =>
      existsSync(join(chaptersDir, slug, `${code}.${ext}`)),
    );
  const chapters = existsSync(chaptersDir)
    ? readdirSync(chaptersDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
    : [];

  return locales
    .map((locale) => {
      const ui = readUi(srcDir, locale.code);
      return {
        locale,
        problems: [
          ...masterKeys
            .filter((key) => !hasText(ui[key]))
            .map((key) => `missing UI text: ${key}`),
          ...Object.keys(ui)
            .filter((key) => !masterKeys.includes(key))
            .map((key) => `UI text not in ${master}: ${key}`),
          ...chapters
            .filter((slug) => !chapterExists(slug, locale.code))
            .map((slug) => `missing chapter: ${slug}`),
        ],
      };
    })
    .filter(({ problems }) => problems.length > 0);
}

/** Reports missing translations during a build, and fails it if a live language has any. */
export default function translations(
  locales: Locale[],
  master: string,
): AstroIntegration {
  let srcDir: string;
  return {
    name: 'translations',
    hooks: {
      'astro:config:done': ({ config }) => {
        srcDir = fileURLToPath(config.srcDir);
      },
      'astro:build:start': ({ logger }) => {
        const gaps = findTranslationGaps(srcDir, locales, master);
        for (const { locale, problems } of gaps) {
          const report = `${locale.code} (${locale.status}):\n  ${problems.join('\n  ')}`;
          if (locale.status === 'live') logger.error(report);
          else logger.warn(report);
        }
        if (gaps.some(({ locale }) => locale.status === 'live')) {
          throw new Error(
            'A live language has translation problems, see above.',
          );
        }
        if (gaps.length === 0) logger.info('All languages are complete.');
      },
    },
  };
}
