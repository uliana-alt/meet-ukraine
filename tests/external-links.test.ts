import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openInNewTab } from '../src/external-links.ts';

test('a link to another site opens in a new tab and says so', () => {
  assert.equal(
    openInNewTab('<a href="https://a.org/">A</a>', 'new tab'),
    '<a href="https://a.org/" target="_blank" rel="noopener">A<span class="visually-hidden"> (new tab)</span></a>',
  );
});

test('a label gets the note, because it replaces the text', () => {
  assert.equal(
    openInNewTab(
      '<a href="https://a.org/" aria-label="A: Site">Site</a>',
      'new tab',
    ),
    '<a href="https://a.org/" aria-label="A: Site (new tab)" target="_blank" rel="noopener">Site</a>',
  );
});

test('links within the site stay in the same tab', () => {
  const html =
    '<link href="https://a.org/"><a href="/en/">Home</a> <a href="#b">B</a> <a href="mailto:a@b.org">C</a>';
  assert.equal(openInNewTab(html, 'new tab'), html);
});
