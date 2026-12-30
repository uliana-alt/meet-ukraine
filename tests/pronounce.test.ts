import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createPronouncer } from '../src/content/pronounce.ts';

const entries = [
  { word: 'Taras Shevchenko', say: 'tah-RAHS shev-CHEN-ko' },
  { word: 'Mohyla', say: 'mo-HIH-lah' },
  { word: 'Kyiv', say: 'KIH-yeev' },
  { word: 'hetman', say: 'HET-mahn' },
];
const say = (sound: string) => `<span class="say">(${sound})</span>`;

test('only the first appearance on a page gets a pronunciation', () => {
  const page = createPronouncer(entries);
  assert.equal(page.inText('Kyiv, Kyiv'), `Kyiv ${say('KIH-yeev')}, Kyiv`);
  assert.equal(page.inHtml('<p>Kyiv</p>'), '<p>Kyiv</p>');
});

test('a full name gets one note, and its parts count as seen', () => {
  const page = createPronouncer(entries);
  assert.equal(
    page.inHtml('<p>Taras Shevchenko. Shevchenko</p>'),
    `<p>Taras Shevchenko ${say('tah-RAHS shev-CHEN-ko')}. Shevchenko</p>`,
  );
  assert.equal(
    page.inText('Kyiv-Mohyla Academy'),
    `Kyiv-Mohyla ${say('KIH-yeev mo-HIH-lah')} Academy`,
  );
});

test('the note goes after a possessive and a closing quotation mark', () => {
  const page = createPronouncer(entries);
  assert.equal(
    page.inText("Shevchenko's boots, “Kyiv” and Kyivans"),
    `Shevchenko's ${say('shev-CHEN-ko')} boots, “Kyiv” ${say('KIH-yeev')} and Kyivans`,
  );
});

test('headings, tags and Ukrainian quotations are left alone', () => {
  const page = createPronouncer(entries);
  const html =
    '<h2 id="kyiv">Kyiv</h2><a href="/Kyiv">x</a> <span lang="uk">Kyiv</span>';
  assert.equal(page.inHtml(html), html);
  assert.equal(page.inText('Hetman'), `Hetman ${say('HET-mahn')}`);
});

test('a pronunciation joins the Ukrainian original in one pair of brackets', () => {
  const page = createPronouncer(entries);
  assert.equal(
    page.inHtml('<strong>Kyiv</strong> (<span lang="uk">«Київ»</span>)'),
    '<strong>Kyiv</strong> (<span lang="uk">«Київ»</span>, <span class="say">KIH-yeev</span>)',
  );
});

test('text is made safe, and a language without a list is unchanged', () => {
  assert.equal(
    createPronouncer([]).inText('Kyiv & <b>'),
    'Kyiv &amp; &lt;b&gt;',
  );
});

test('a word and its pronunciation must have the same number of parts', () => {
  assert.throws(() =>
    createPronouncer([{ word: 'Taras Shevchenko', say: 'tah-RAHS' }]),
  );
});

test('a first name is left alone when another surname follows it', () => {
  const say = createPronouncer([{ word: 'Jan Koum', say: 'yahn KOOM' }]);
  assert.equal(say.inText('Jan Girando'), 'Jan Girando');
  assert.equal(
    say.inText('Jan Koum'),
    'Jan Koum <span class="say">(yahn KOOM)</span>',
  );
});

test('a name that is said as it is written gets no note', () => {
  const page = createPronouncer([{ word: 'Shchek', say: 'SHCHEK' }]);
  assert.equal(page.inText('Kyi, Shchek'), 'Kyi, Shchek');
});

test('a name marked as silent gets no pronunciation', () => {
  const { inHtml } = createPronouncer([{ word: 'Kulish', say: 'koo-LEESH' }]);
  const silent = '<span data-silent>Kulish</span>';
  assert.equal(inHtml(silent), silent);
  assert.match(inHtml('Kulish'), /koo-LEESH/);
});
