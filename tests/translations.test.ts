import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { findTranslationGaps } from '../integrations/translations.ts';
import type { Locale } from '../src/i18n/locales.ts';

const src = mkdtempSync(join(tmpdir(), 'translations-'));
after(() => rmSync(src, { recursive: true }));

mkdirSync(join(src, 'i18n/ui'), { recursive: true });
mkdirSync(join(src, 'content/chapters/air'), { recursive: true });
const ui = (code: string, text: object) =>
  writeFileSync(join(src, `i18n/ui/${code}.json`), JSON.stringify(text));
ui('en', { a: 'A', b: 'B' });
ui('uk', { a: 'А', b: ' ', c: 'В' });
writeFileSync(join(src, 'content/chapters/air/en.md'), '');

const locale = (code: string): Locale => ({
  code,
  name: code,
  dir: 'ltr',
  status: 'live',
});

test('a complete language has no gaps', () => {
  assert.deepEqual(findTranslationGaps(src, [locale('en')], 'en'), []);
});

test('blank, unknown and missing translations are reported', () => {
  const [gap] = findTranslationGaps(src, [locale('uk')], 'en');
  assert.deepEqual(gap?.problems, [
    'missing UI text: b',
    'UI text not in en: c',
    'missing chapter: air',
  ]);
});

test('a language with no files reports everything', () => {
  const [gap] = findTranslationGaps(src, [locale('pl')], 'en');
  assert.equal(gap?.problems.length, 3);
});
