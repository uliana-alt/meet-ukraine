import { artNames, type ArtName } from './schemas';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../../site.config';
import { defaultLocale, locales } from '../i18n/locales';
import { checkContent, hasTodo, type ContentModel, type Page } from './check';
import { unlinkHidden } from './links';
import { createPronouncer } from './pronounce';
import { checkSchedule, releasedPages, releases, today } from './schedule';

/** `air/en` to `['air', 'en']`. */
function splitId(id: string): [slug: string, code: string] {
  const slash = id.lastIndexOf('/');
  return [id.slice(0, slash), id.slice(slash + 1)];
}

type PageTexts = 'chapterTexts' | 'cardTexts' | 'guideTexts';
type TextCollection = PageTexts | 'photoTexts' | 'factTexts' | 'mediaTexts';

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
  const [chapters, cards, guides, photos, facts] = await Promise.all([
    getCollection('chapters'),
    getCollection('cards'),
    getCollection('guides'),
    getCollection('photos'),
    getCollection('facts'),
  ]);
  const [chapterTexts, cardTexts, guideTexts, photoTexts, factTexts] =
    await Promise.all([
      textStates('chapterTexts'),
      textStates('cardTexts'),
      textStates('guideTexts'),
      textStates('photoTexts'),
      textStates('factTexts'),
    ]);
  const ids = (references: { id: string }[]) => references.map(({ id }) => id);

  // Text files whose folder has no shared.yaml would otherwise vanish silently.
  for (const [type, items, texts] of [
    ['chapters', chapters, chapterTexts],
    ['cards', cards, cardTexts],
    ['guides', guides, guideTexts],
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
            ...data.sections.flatMap(({ photo, album }) => [
              ...(photo ? [photo] : []),
              ...album,
            ]),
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
          after: data.after?.id,
          photos: ids([
            ...(data.photo ? [data.photo] : []),
            ...(data.cover ? [data.cover] : []),
            ...data.album,
          ]),
          facts: ids([...data.facts, ...data.timeline]),
          texts: cardTexts[id] ?? {},
        },
      ]),
    ),
    guides: Object.fromEntries(
      guides.map(({ id, data }) => [
        id,
        {
          name: `guides/${id}`,
          core: false,
          photos: ids(data.album),
          facts: ids(data.facts),
          texts: guideTexts[id] ?? {},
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
  const model = await loadModel();
  const problems = checkContent(model, locales, defaultLocale);
  const pages = [model.chapters, model.cards, model.guides].flatMap((items) =>
    Object.values(items).map(({ name }) => name),
  );
  for (const message of checkSchedule(releases, pages))
    problems.push({ level: 'error', message });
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

const folders = {
  chapterTexts: 'chapters',
  cardTexts: 'cards',
  guideTexts: 'guides',
} as const;

const isReleased = (page: string) =>
  (siteConfig.includeDrafts && siteConfig.previewReleases === undefined) ||
  releasedPages(releases, today(), siteConfig.previewReleases).has(page);

const isVisible = ({ id, collection, data }: CollectionEntry<PageTexts>) =>
  (data.status === 'ready' || siteConfig.includeDrafts) &&
  isReleased(`${folders[collection]}/${splitId(id)[0]}`);

/** A page's address after the language: `air`, `cards/mriya`. */
const pathOf = ({ id, collection }: CollectionEntry<PageTexts>) =>
  `${folders[collection]}/${splitId(id)[0]}`.replace(/^chapters\//, '');

/** Tells which addresses are pages that readers of a language cannot open yet. */
async function hiddenPages(locale: string) {
  const texts = (
    await Promise.all([
      getCollection('chapterTexts'),
      getCollection('cardTexts'),
      getCollection('guideTexts'),
    ])
  ).flat();
  const all = new Set(texts.map(pathOf));
  for (const text of texts)
    if (splitId(text.id)[1] === locale && isVisible(text))
      all.delete(pathOf(text));
  if (!(await getPronunciation(locale))) all.add('pronunciation');
  return all;
}

/** Joins shared data with one language's text, for the pages visible in that language. */
async function inLanguage<
  Shared extends { id: string },
  Text extends CollectionEntry<PageTexts>,
>(items: Shared[], texts: Text[], locale: string) {
  const hidden = await hiddenPages(locale);
  /** The text without links to pages that are not published yet. */
  const linked = (text: Text): Text =>
    text.rendered
      ? {
          ...text,
          rendered: {
            ...text.rendered,
            html: unlinkHidden(text.rendered.html, pathOf(text), (target) =>
              hidden.has(target),
            ),
          },
        }
      : text;
  return items.flatMap((shared) => {
    const versions = texts.filter(({ id }) => splitId(id)[0] === shared.id);
    const text = versions.find(({ id }) => splitId(id)[1] === locale);
    const available = versions.map(({ id }) => splitId(id)[1]);
    return text
      ? [{ slug: shared.id, shared, text: linked(text), available }]
      : [];
  });
}

/** Chapters to show in one language, in order, with the languages each exists in. */
export async function getChapters(locale: string) {
  const [items, texts] = await Promise.all([
    getCollection('chapters'),
    getCollection('chapterTexts', isVisible),
  ]);
  return (await inLanguage(items, texts, locale)).sort(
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

/** How many cards the homepage shows. The first ones never change. */
export const homeCards = { shown: 6, fixed: 3 };

/**
 * The famous things for the homepage, in the order of `home`: those it shows,
 * and the others, which take turns in the places after the fixed ones. The page
 * with every card is worth a link only when it shows more than the homepage.
 */
export async function getHomeCards(locale: string) {
  const all = await getCards(locale);
  const famous = all
    .filter(({ shared }) => shared.data.kind === 'famous')
    .sort((a, b) => (a.shared.data.home ?? 99) - (b.shared.data.home ?? 99));
  const shown = famous.slice(0, homeCards.shown);
  return {
    shown,
    others: famous.slice(homeCards.shown),
    hasMore: all.length > shown.length,
  };
}

/** Guides to show in one language, in order. */
export async function getGuides(locale: string) {
  const [items, texts] = await Promise.all([
    getCollection('guides'),
    getCollection('guideTexts', isVisible),
  ]);
  return (await inLanguage(items, texts, locale)).sort(
    (a, b) => a.shared.data.order - b.shared.data.order,
  );
}

/**
 * Every page to read in one language, one after another: the guides, the
 * chapters, then the cards in the order of the chapters they follow. A card
 * with `follows` comes straight after the card it names.
 */
export async function getReadingOrder(locale: string) {
  const [guides, chapters, cards] = await Promise.all([
    getGuides(locale),
    getChapters(locale),
    getCards(locale),
  ]);
  const order = new Map(
    (await getCollection('chapters')).map(({ id, data }) => [id, data.order]),
  );
  const place = ({ shared }: Card) =>
    order.get(shared.data.after?.id ?? '') ?? Infinity;
  const group = ({ slug, shared }: Card) => shared.data.follows?.id ?? slug;
  const sorted = [...cards].sort(
    (a, b) =>
      (place(a) === place(b) ? 0 : place(a) - place(b)) ||
      group(a).localeCompare(group(b), 'en') ||
      Number(!!a.shared.data.follows) - Number(!!b.shared.data.follows) ||
      a.slug.localeCompare(b.slug, 'en'),
  );
  return [...guides, ...chapters, ...sorted].map(({ text, shared }) => ({
    path: pathOf(text),
    title: text.data.title,
    description: text.data.description,
    art: shared.data.teaser ?? shared.data.art,
  }));
}

export type Chapter = Awaited<ReturnType<typeof getChapters>>[number];
export type Card = Awaited<ReturnType<typeof getCards>>[number];

/** Text in one language, or in English while a draft is still being translated. */
async function getText<C extends 'photoTexts' | 'factTexts' | 'mediaTexts'>(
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

export async function getMedia(slug: string, locale: string) {
  const media = await getEntry('media', slug);
  if (!media) throw new Error(`Unknown media "${slug}"`);
  return { ...media.data, text: await getText('mediaTexts', slug, locale) };
}

export async function getFact(slug: string, locale: string) {
  const fact = await getEntry('facts', slug);
  if (!fact) throw new Error(`Unknown fact "${slug}"`);
  return { ...fact.data, text: await getText('factTexts', slug, locale) };
}

/** Splits a chapter's HTML into its introduction and its `##` sections. */
export function splitSections(html: string) {
  const sections = html.split(/(?=<h2[ >])/);
  // Text before the first heading, if there is any.
  const lead = /^\s*<h2[ >]/.test(html) ? '' : (sections.shift() ?? '');
  return { lead, sections };
}

/**
 * Splits a section after its heading and first paragraph, where its picture goes.
 * A paragraph that ends with a colon keeps the block it announces.
 */
export function splitOpening(html: string) {
  const opening =
    /^\s*<h2[^]*?<\/h2>(?:\s*<p>[^]*?<\/p>)?/.exec(html)?.[0] ?? '';
  const rest = html.slice(opening.length);
  const announced = opening.endsWith(':</p>')
    ? (/^\s*<(p|blockquote|ul|ol|table)\b[^]*?<\/\1>/.exec(rest)?.[0] ?? '')
    : '';
  return {
    opening: opening + announced,
    rest: rest.slice(announced.length),
  };
}

/**
 * Splits text at `<!-- photos: one, two -->`, `<!-- art: name -->` and
 * `<!-- media: name -->`, which show those photos, that drawing or that recording
 * there. `known` is the section's `album`: a photo outside it is a mistake.
 */
export function splitPictures(html: string, known: string[]) {
  const [first = '', ...others] = html.split(
    /<!-- (photos|art|media): (.*?) -->/,
  );
  const blocks: {
    html: string;
    photos: string[];
    art?: ArtName;
    media?: string;
  }[] = [{ html: first, photos: [] }];
  for (let i = 0; i < others.length; i += 3) {
    const names = (others[i + 1] ?? '').split(',').map((name) => name.trim());
    const text = others[i + 2] ?? '';
    if (others[i] === 'media') {
      blocks.push({ html: text, photos: [], media: names[0] });
      continue;
    }
    if (others[i] === 'art') {
      const art = artNames.find((name) => name === names[0]);
      if (!art) throw new Error(`There is no drawing "${names[0]}"`);
      blocks.push({ html: text, photos: [], art });
      continue;
    }
    const unknown = names.find((slug) => !known.includes(slug));
    if (unknown) throw new Error(`Photo "${unknown}" is not in the album`);
    blocks.push({ html: text, photos: names });
  }
  const placed = blocks.flatMap(({ photos }) => photos);
  return { blocks, left: known.filter((slug) => !placed.includes(slug)) };
}

/** The list of pronunciations for readers of one language, if there is one to show. */
export async function getPronunciation(locale: string) {
  const list = await getEntry('pronunciation', locale);
  if (!list || (list.data.status === 'draft' && !siteConfig.includeDrafts))
    return undefined;
  return list.data;
}

/**
 * Adds pronunciations to one page. Make a new one for each page. Phrases
 * of several words stay out: the “Do” of “Do pobachennia” is an English word too.
 */
export async function getPronouncer(locale: string) {
  const list = await getPronunciation(locale);
  return createPronouncer(
    list
      ? [
          ...list.people,
          ...list.places,
          ...list.words,
          ...list.useful.filter(({ word }) => !word.includes(' ')),
        ]
      : [],
  );
}

/**
 * Names and positions for the small maps inside the stories. The `status` of a
 * place is about its text on the big map, so it does not matter here.
 */
export async function getPlacePoints(locale: string) {
  return Promise.all(
    (await getCollection('places')).map(async ({ id, data }) => {
      const text =
        (await getEntry('placeTexts', `${id}/${locale}`)) ??
        (await getEntry('placeTexts', `${id}/${defaultLocale}`));
      if (!text) throw new Error(`places: "${id}" has no text`);
      const { latitude, longitude } = data;
      return { slug: id, name: text.data.name, latitude, longitude };
    }),
  );
}

/** Places on the map, each with the visible pages that mention it. */
export async function getPlaces(locale: string) {
  const [chapters, cards, places] = await Promise.all([
    getChapters(locale),
    getCards(locale),
    getCollection('places'),
  ]);
  const found = await Promise.all(
    places.map(async ({ id, data }) => {
      const text =
        (await getEntry('placeTexts', `${id}/${locale}`)) ??
        (await getEntry('placeTexts', `${id}/${defaultLocale}`));
      if (!text) throw new Error(`places: "${id}" has no text`);
      const pages = [
        ...chapters
          .filter(({ slug }) => data.chapters.some(({ id }) => id === slug))
          .map(({ slug, text }) => ({ path: slug, title: text.data.title })),
        ...cards
          .filter(({ slug }) => data.cards.some(({ id }) => id === slug))
          .map(({ slug, text }) => ({
            path: `cards/${slug}`,
            title: text.data.title,
          })),
      ];
      return { slug: id, ...data, ...text.data, pages };
    }),
  );
  return found
    .filter(
      ({ pages, status }) =>
        pages.length > 0 && (status === 'ready' || siteConfig.includeDrafts),
    )
    .sort((a, b) => a.name.localeCompare(b.name, locale));
}

/**
 * The largest cities, for the map in `overview`. Their stories were approved
 * with that chapter, so the `status` of a place, which is about its line on
 * the page `map`, does not hide them.
 */
export async function getLargestCities(locale: string) {
  const places = await getCollection('places');
  const cities = await Promise.all(
    places
      .filter(({ data }) => data.population !== undefined)
      .map(async ({ id, data }) => {
        const text =
          (await getEntry('placeTexts', `${id}/${locale}`)) ??
          (await getEntry('placeTexts', `${id}/${defaultLocale}`));
        if (!text?.data.about || !text.data.age)
          throw new Error(`places: "${id}" has no story for the map of cities`);
        return { slug: id, ...data, ...text.data };
      }),
  );
  if (cities.length === 0) throw new Error('The map of cities is empty');
  return cities.sort((a, b) => (b.population ?? 0) - (a.population ?? 0));
}

/** The privacy page. Counting visits is allowed only once readers can see it. */
export async function getPrivacy(locale: string) {
  const text = await getEntry('pages', `privacy/${locale}`);
  const ready = text?.data.status === 'ready';
  if (
    siteConfig.analyticsToken &&
    !siteConfig.includeDrafts &&
    !(ready && siteConfig.contact)
  )
    throw new Error(
      `Statistics need a privacy page that is ready in "${locale}", and a contact in site.config.ts`,
    );
  return ready || siteConfig.includeDrafts ? text : undefined;
}

/** How others may use the texts and drawings. */
export async function getTerms(locale: string) {
  const text = await getEntry('pages', `terms/${locale}`);
  return text?.data.status === 'ready' || siteConfig.includeDrafts
    ? text
    : undefined;
}
