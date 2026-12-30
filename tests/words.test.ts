import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

/**
 * Words the site never uses. The reasons are in CLAUDE.md, “Editorial rules”.
 * `allowed` lists the files that may, such as the guides about spelling.
 */
const spelling = [
  'guides/kyiv-or-kiev/',
  'guides/ukraine-or-the-ukraine/',
  'facts/kyiv-ap-style/',
];
const rules: { word: RegExp; allowed?: string[]; quotes?: boolean }[] = [
  // Letters that Russian has and Ukrainian does not
  { word: /[ыэъёЫЭЪЁ]/u },
  {
    word: /\b(?:Kiev|Kharkov|Lvov|Odessa|Dnepr\w*|Nikolaev|Donbass)\b/,
    allowed: spelling,
  },
  { word: /\bthe Ukraine\b/, allowed: spelling },
  {
    word: /Ch[eo]rnobyl|чорнобил/i,
    allowed: ['guides/kyiv-or-kiev/', 'pronunciation/'],
  },
  { word: /радянськ/i },
  {
    word: /heaviest (?:aircraft|aeroplane|airplane|plane)|найважч\p{L}+ літак/iu,
  },
  { word: /\bthe Mriya\b/i },
  { word: /ears of wheat|тр(?:и|ьох) колос/i },
  { word: /borscht|borsht|borsch(?!ch)\b/i },
  // British spelling, but a quotation keeps its own
  { word: /\bairplanes?\b/i, quotes: true },
];

/** The texts readers see. Sources in `shared.yaml` keep their own titles. */
const files = ['src/content', 'src/i18n/ui'].flatMap((folder) =>
  readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .filter(
      (file) =>
        /\.(?:md|yaml|json)$/.test(file) &&
        !/(?:^|\/)(?:shared\.yaml|README\.md)$/.test(file),
    )
    .map((file) => ({ file, text: readFileSync(`${folder}/${file}`, 'utf8') })),
);

test('no text uses a word the site avoids', () => {
  const found = files.flatMap(({ file, text }) =>
    text.split('\n').flatMap((line, index) => {
      // The label of an old print, which spells the city as it was printed
      if (line.includes('"lavra.old"')) return [];
      const plain = line.replace(/https?:\/\/[^\s)'"]+/g, '');
      return rules
        .filter(
          ({ word, allowed = [], quotes }) =>
            word.test(plain) &&
            !allowed.some((folder) => file.startsWith(folder)) &&
            !(quotes && plain.startsWith('>')),
        )
        .map(({ word }) => `${file}:${index + 1} ${word.exec(plain)?.[0]}`);
    }),
  );
  assert.deepEqual(found, []);
});
