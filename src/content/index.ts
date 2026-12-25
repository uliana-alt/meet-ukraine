import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../../site.config';
import { defaultLocale, locales } from '../i18n/locales';
import { checkContent, hasTodo, type ContentModel, type Page } from './check';

/** `air/en` to `['air', 'en']`. */
function splitId(id: string): [slug: string, code: string] {
  const slash = id.lastIndexOf('/');
  return [id.slice(0, slash), id.slice(slash + 1)];
}

type TextCollection = 'chapterTexts' | 'cardTexts' | 'photoTexts' | 'factTexts';

async function textStates(collection: TextCollection) {
  const states: Record<string, Page['texts']> = {};
  for (const entry of await getCollection(collection)) {
    const [slug, code] = splitId(entry.id);
    (states[slug] ??= {})[code] = {
      ready: 'status' in entry.data && entry.data.status === 'ready',
      todo: hasTodo(entry.data, entry.body),
      sections: (entry.body ?? '').match(/^## /gm)?.length ?? 0,
    };
  }
  return states;
}

async function loadModel(): Promise<ContentModel> {
  const [chapters, cards, photos, facts] = await Promise.all([
    getCollection('chapters'),
    getCollection('cards'),
    getCollection('photos'),
    getCollection('facts'),
  ]);
  const [chapterTexts, cardTexts, photoTexts, factTexts] = await Promise.all([
    textStates('chapterTexts'),
    textStates('cardTexts'),
    textStates('photoTexts'),
    textStates('factTexts'),
  ]);
  const ids = (references: { id: string }[]) => references.map(({ id }) => id);

  // Text files whose folder has no shared.yaml would otherwise vanish silently.
  for (const [type, items, texts] of [
    ['chapters', chapters, chapterTexts],
    ['cards', cards, cardTexts],
    ['photos', photos, photoTexts],
    ['facts', facts, factTexts],
  ] as const) {
    for (const slug of Object.keys(texts)) {
      if (!items.some(({ id }) => id === slug))
        throw new Error(`src/content/${type}/${slug} has no shared.yaml`);
    }
  }

  return {
    chapters: Object.fromEntries(
      chapters.map(({ id, data }) => [
        id,
        {
          name: `chapters/${id}`,
          core: data.core,
          photos: ids([
            ...(data.cover ? [data.cover] : []),
            ...data.sections.flatMap(({ photo }) => photo ?? []),
          ]),
          facts: ids(data.sections.flatMap(({ facts }) => facts)),
          sections: data.sections.length,
          texts: chapterTexts[id] ?? {},
        },
      ]),
    ),
    cards: Object.fromEntries(
      cards.map(({ id, data }) => [
        id,
        {
          name: `cards/${id}`,
          core: false,
          after: data.after.id,
          photos: data.photo ? [data.photo.id] : [],
          facts: ids(data.facts),
          texts: cardTexts[id] ?? {},
        },
      ]),
    ),
    photos: Object.fromEntries(
      photos.map(({ id, data }) => [
        id,
        {
          placeholder: data.kind === 'placeholder',
          todo: hasTodo(data),
          texts: photoTexts[id] ?? {},
        },
      ]),
    ),
    facts: Object.fromEntries(
      facts.map(({ id, data }) => [
        id,
        {
          verified: data.verified,
          todo: hasTodo(data),
          texts: factTexts[id] ?? {},
        },
      ]),
    ),
  };
}

async function runCheck() {
  const problems = checkContent(await loadModel(), locales, defaultLocale);
  const list = (level: string) =>
    problems
      .filter((problem) => problem.level === level)
      .map(({ message }) => `  ${message}`);
  const warnings = list('warning');
  const errors = list('error');
  if (warnings.length > 0)
    console.warn(`[content] Still to do:\n${warnings.join('\n')}`);
  if (errors.length > 0)
    throw new Error(`Content cannot be published:\n${errors.join('\n')}`);
}

let checked: Promise<void> | undefined;

/** Stops the build if the content breaks a publishing rule. Runs once per build. */
export function assertContent(): Promise<void> {
  // In development, check every time so that edits are picked up.
  if (import.meta.env.DEV) return runCheck();
  return (checked ??= runCheck());
}

const isVisible = ({ data }: CollectionEntry<'chapterTexts' | 'cardTexts'>) =>
  data.status === 'ready' || siteConfig.includeDrafts;

/** Joins shared data with one language's text, for the pages visible in that language. */
function inLanguage<
  Shared extends { id: string },
  Text extends CollectionEntry<'chapterTexts' | 'cardTexts'>,
>(items: Shared[], texts: Text[], locale: string) {
  return items.flatMap((shared) => {
    const versions = texts.filter(({ id }) => splitId(id)[0] === shared.id);
    const text = versions.find(({ id }) => splitId(id)[1] === locale);
    const available = versions.map(({ id }) => splitId(id)[1]);
    return text ? [{ slug: shared.id, shared, text, available }] : [];
  });
}

/** Chapters to show in one language, in order, with the languages each exists in. */
export async function getChapters(locale: string) {
  const [items, texts] = await Promise.all([
    getCollection('chapters'),
    getCollection('chapterTexts', isVisible),
  ]);
  return inLanguage(items, texts, locale).sort(
    (a, b) => a.shared.data.order - b.shared.data.order,
  );
}

/** "It's actually Ukrainian" cards to show in one language. */
export async function getCards(locale: string) {
  const [items, texts] = await Promise.all([
    getCollection('cards'),
    getCollection('cardTexts', isVisible),
  ]);
  return inLanguage(items, texts, locale);
}

export type Chapter = Awaited<ReturnType<typeof getChapters>>[number];
export type Card = Awaited<ReturnType<typeof getCards>>[number];

/** Text in one language, or in English while a draft is still being translated. */
async function getText<C extends 'photoTexts' | 'factTexts'>(
  collection: C,
  slug: string,
  locale: string,
) {
  const text =
    (await getEntry(collection, `${slug}/${locale}`)) ??
    (await getEntry(collection, `${slug}/${defaultLocale}`));
  if (!text) throw new Error(`${collection}: "${slug}" has no text`);
  return text.data as CollectionEntry<C>['data'];
}

export async function getPhoto(slug: string, locale: string) {
  const photo = await getEntry('photos', slug);
  if (!photo) throw new Error(`Unknown photo "${slug}"`);
  return { ...photo.data, text: await getText('photoTexts', slug, locale) };
}

export async function getFact(slug: string, locale: string) {
  const fact = await getEntry('facts', slug);
  if (!fact) throw new Error(`Unknown fact "${slug}"`);
  return { ...fact.data, text: await getText('factTexts', slug, locale) };
}

/** Splits a chapter's HTML into its introduction and its `##` sections. */
export function splitSections(html: string) {
  const [lead = '', ...sections] = html.split(/(?=<h2[ >])/);
  return { lead, sections };
}
