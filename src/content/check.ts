/**
 * Checks that span several files, which schemas cannot do. Errors stop the
 * build; warnings are work still to do. Plain data in and out, so it is easy to test.
 */
import type { Locale } from '../i18n/locales';

interface Texts {
  /** Language code to that language's text. */
  texts: Record<string, { ready: boolean; todo: boolean; sections?: number }>;
}

export interface Page extends Texts {
  name: string;
  core: boolean;
  after?: string;
  photos: string[];
  facts: string[];
  /** How many sections every language must have. Chapters only. */
  sections?: number;
}

export interface ContentModel {
  chapters: Record<string, Page>;
  cards: Record<string, Page>;
  guides: Record<string, Page>;
  photos: Record<string, Texts & { placeholder: boolean; todo: boolean }>;
  facts: Record<string, Texts & { verified: boolean; todo: boolean }>;
}

export interface Problem {
  level: 'error' | 'warning';
  message: string;
}

export function hasTodo(...parts: unknown[]): boolean {
  return /TODO:?\s*verify/i.test(JSON.stringify(parts));
}

export function checkContent(
  { chapters, cards, guides, photos, facts }: ContentModel,
  locales: Pick<Locale, 'code' | 'status'>[],
  master: string,
): Problem[] {
  const problems: Problem[] = [];
  const error = (message: string) => problems.push({ level: 'error', message });
  const warn = (message: string) =>
    problems.push({ level: 'warning', message });

  const codes = locales.map(({ code }) => code);
  for (const [type, items] of Object.entries({
    chapters,
    cards,
    guides,
    photos,
    facts,
  })) {
    for (const [slug, { texts }] of Object.entries(items)) {
      for (const code of Object.keys(texts)) {
        if (!codes.includes(code))
          error(`${type}/${slug}: "${code}" is not a site language`);
      }
    }
  }

  for (const page of [
    ...Object.values(chapters),
    ...Object.values(cards),
    ...Object.values(guides),
  ]) {
    if (page.after !== undefined && !chapters[page.after])
      error(`${page.name}: unknown chapter "${page.after}"`);
    for (const slug of page.photos)
      if (!photos[slug]) error(`${page.name}: unknown photo "${slug}"`);
    for (const slug of page.facts)
      if (!facts[slug]) error(`${page.name}: unknown fact "${slug}"`);

    for (const [code, text] of Object.entries(page.texts)) {
      if (page.sections !== undefined && text.sections !== page.sections)
        error(
          `${page.name} (${code}): has ${text.sections} sections, but shared.yaml lists ${page.sections}`,
        );
    }

    const languagesReady = codes.filter((code) => page.texts[code]?.ready);

    if (languagesReady.length > 0) {
      for (const slug of page.photos) {
        if (photos[slug]?.placeholder)
          error(`${page.name}: photo "${slug}" is still a placeholder`);
        if (photos[slug]?.todo)
          error(`${page.name}: photo "${slug}" contains "TODO: verify"`);
      }
      for (const slug of page.facts) {
        const fact = facts[slug];
        if (fact && (!fact.verified || fact.todo))
          error(`${page.name}: fact "${slug}" is not verified`);
      }
    }

    for (const { code, status } of locales) {
      if (page.texts[code]?.ready) {
        if (page.texts[code].todo)
          error(`${page.name} (${code}): text contains "TODO: verify"`);
        for (const [type, items, slugs] of [
          ['photo', photos, page.photos],
          ['fact', facts, page.facts],
        ] as const) {
          for (const slug of slugs) {
            const item = items[slug];
            if (!item) continue;
            if (!item.texts[code])
              error(`${page.name} (${code}): ${type} "${slug}" has no text`);
            else if (item.texts[code].todo)
              error(
                `${page.name} (${code}): ${type} "${slug}" contains "TODO: verify"`,
              );
          }
        }
      } else if (page.texts[master]?.ready) {
        const message = `${page.name} (${code}): translation is ${page.texts[code] ? 'a draft' : 'missing'}`;
        if (page.core && status === 'live') error(message);
        else warn(message);
      }
    }
  }
  return problems;
}
