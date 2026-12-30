import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pageAfter } from '../src/content/reading-order.ts';

const pages = ['guides/a', 'air', 'cards/b'].map((path) => ({ path }));

test('each page leads to the next one', () => {
  assert.equal(pageAfter(pages, 'guides/a')?.path, 'air');
  assert.equal(pageAfter(pages, 'air')?.path, 'cards/b');
});

test('the last page leads back to the first', () => {
  assert.equal(pageAfter(pages, 'cards/b')?.path, 'guides/a');
});

test('a page never leads to itself', () => {
  assert.equal(pageAfter([{ path: 'air' }], 'air'), undefined);
  assert.equal(pageAfter([], 'air'), undefined);
});
