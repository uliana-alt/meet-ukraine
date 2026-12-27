import assert from 'node:assert/strict';
import { test } from 'node:test';
import { markDifferences } from '../src/content/differences.ts';

const marked = (name: string, old: string) =>
  markDifferences(
    `<li><strong>${name}</strong>, not <span class="old">${old}</span></li>`,
  ).replace(/<(?!\/?mark)[^>]+>/g, '');

test('marks only the letters that differ', () => {
  assert.equal(
    marked('Kyiv', 'Kiev'),
    'K<mark>yi</mark>v, not K<mark>ie</mark>v',
  );
  assert.equal(
    marked('Chornobyl', 'Chernobyl'),
    'Ch<mark>o</mark>rnobyl, not Ch<mark>e</mark>rnobyl',
  );
  assert.equal(
    marked('Lviv', 'Lvov'),
    'Lv<mark>i</mark>v, not Lv<mark>o</mark>v',
  );
  assert.equal(marked('Odesa', 'Odessa'), 'Odesa, not Odes<mark>s</mark>a');
  assert.equal(
    marked('Ukraine', 'the Ukraine'),
    'Ukraine, not <mark>the</mark> Ukraine',
  );
});

test('leaves other bold words alone', () => {
  const html = '<p><strong>Kyiv</strong> is old.</p>';
  assert.equal(markDifferences(html), html);
});

test('works after other bold words and with a pronunciation', () => {
  assert.equal(
    markDifferences(
      '<p><strong>Yes</strong></p><li><strong>Lviv <span class="say">(LVEEV)</span></strong>, not <span class="old">Lvov</span></li>',
    ),
    '<p><strong>Yes</strong></p><li><strong>Lv<mark>i</mark>v <span class="say">(LVEEV)</span></strong>, not <span class="old">Lv<mark>o</mark>v</span></li>',
  );
});
