import assert from 'node:assert/strict';
import { test } from 'node:test';
import { z } from 'astro/zod';
import { checkContent, hasTodo } from '../src/content/check.ts';
import type { ContentModel } from '../src/content/check.ts';
import { factSchema, photoSchema } from '../src/content/schemas.ts';
import { formatFactValue } from '../src/i18n/format.ts';

const locales = [
  { code: 'en', status: 'live' },
  { code: 'uk', status: 'live' },
  { code: 'pl', status: 'draft' },
] as const;

const done = { ready: true, todo: false };

/** A publishable site, except that Polish (a draft language) is missing. */
const model = () => ({
  chapters: {
    air: {
      name: 'chapters/air',
      core: true,
      photos: ['plane'],
      facts: ['span'],
      texts: { en: { ...done }, uk: { ...done } } as Record<
        string,
        { ready: boolean; todo: boolean }
      >,
    },
  },
  cards: {} as ContentModel['cards'],
  guides: {} as ContentModel['guides'],
  photos: {
    plane: { placeholder: false, todo: false, texts: { en: done, uk: done } },
  },
  facts: {
    span: { verified: true, todo: false, texts: { en: done, uk: done } },
  },
});

const errors = (content: ContentModel) =>
  checkContent(content, [...locales], 'en')
    .filter(({ level }) => level === 'error')
    .map(({ message }) => message);

test('complete content passes, and gaps in a draft language only warn', () => {
  assert.deepEqual(checkContent(model(), [...locales], 'en'), [
    {
      level: 'warning',
      message: 'chapters/air (pl): translation is missing',
    },
  ]);
});

test('ready pages cannot use placeholders, unverified facts or TODOs', () => {
  const content = model();
  content.photos.plane.placeholder = true;
  content.facts.span.verified = false;
  content.chapters.air.texts.uk = { ready: true, todo: true };
  assert.deepEqual(errors(content), [
    'chapters/air: photo "plane" is still a placeholder',
    'chapters/air: fact "span" is not verified',
    'chapters/air (uk): text contains "TODO: verify"',
  ]);
});

test('drafts may use placeholders and unverified facts', () => {
  const content = model();
  content.photos.plane.placeholder = true;
  content.facts.span.verified = false;
  const draft = { ready: false, todo: true };
  content.chapters.air.texts = { en: draft, uk: draft };
  assert.deepEqual(errors(content), []);
});

test('a live language needs every core chapter', () => {
  const content = model();
  delete content.chapters.air.texts.uk;
  assert.deepEqual(errors(content), [
    'chapters/air (uk): translation is missing',
  ]);
  content.chapters.air.core = false;
  assert.deepEqual(errors(content), []);
});

test('unknown languages and references are errors', () => {
  const content = model();
  content.chapters.air.texts.ua = done;
  content.chapters.air.photos.push('nope');
  content.cards.bells = {
    ...content.chapters.air,
    name: 'cards/bells',
    after: 'missing',
    photos: [],
    texts: {},
  };
  assert.deepEqual(errors(content), [
    'chapters/air: "ua" is not a site language',
    'chapters/air: unknown photo "nope"',
    'cards/bells: unknown chapter "missing"',
  ]);
});

test('every language needs the sections listed in shared.yaml', () => {
  const content = model();
  const [en, uk] = [2, 1].map((sections) => ({ ...done, sections }));
  const air = { ...content.chapters.air, sections: 2, texts: { en, uk } };
  assert.deepEqual(errors({ ...content, chapters: { air } } as ContentModel), [
    'chapters/air (uk): has 1 sections, but shared.yaml lists 2',
  ]);
});

test('TODO markers are found in data and text', () => {
  assert.ok(hasTodo({ a: ['TODO: verify'] }));
  assert.ok(hasTodo({}, 'Built in 1988 <!-- todo verify -->'));
  assert.ok(!hasTodo({}, 'Verified'));
});

test('photos need an author, source and licence', () => {
  const schema = photoSchema(z.string());
  const photo = {
    kind: 'photo',
    file: './a.jpg',
    author: 'A',
    source: 'B',
    licence: 'C',
  };
  assert.ok(schema.safeParse(photo).success);
  for (const key of ['author', 'source', 'licence'])
    assert.ok(!schema.safeParse({ ...photo, [key]: ' ' }).success, key);
});

test('verified facts need a source, and dates survive YAML', () => {
  const fact = (value: unknown, verified = false) =>
    factSchema.safeParse({
      claim: 'Test',
      value: { type: 'date', value },
      verified,
    });
  assert.ok(!fact('1988', true).success);
  assert.equal(fact(1988).data?.value.value, '1988');
  assert.equal(fact(new Date('1988-12-21')).data?.value.value, '1988-12-21');
  assert.ok(!fact('1988-13').success);
  assert.ok(!fact('1988-02-31').success);
});

test('values are written the way each language does', () => {
  const t = (key: string) => (key === 'unit.tonne' ? '{value} т' : key);
  const write = (
    value: Parameters<typeof formatFactValue>[0],
    locale: string,
  ) => formatFactValue(value, locale, t).replace(/\s/g, ' ');
  const span = { type: 'number', value: 1234.5, unit: 'meter' } as const;
  assert.equal(write(span, 'en'), '1,234.5 m');
  assert.equal(write(span, 'uk'), '1 234,5 м');
  assert.equal(
    write({ type: 'number', value: 25000, unit: 'tonne' }, 'uk'),
    '25 000 т',
  );
  assert.equal(write({ type: 'date', value: '1988' }, 'uk'), '1988');
  assert.equal(
    write({ type: 'date', value: '1991-08-24' }, 'en'),
    'August 24, 1991',
  );
});

test('a ready guide needs verified facts too', () => {
  const content = model();
  content.guides = {
    'known-for': {
      name: 'guides/known-for',
      core: false,
      photos: [],
      facts: ['span'],
      texts: { en: done, uk: done },
    },
  };
  assert.deepEqual(errors(content), []);
  content.facts.span.verified = false;
  assert.ok(
    errors(content).includes('guides/known-for: fact "span" is not verified'),
  );
});
