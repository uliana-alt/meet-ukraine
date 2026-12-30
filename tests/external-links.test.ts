import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openInNewTab } from '../src/external-links.ts';

test('a link to another site opens in a new tab and says so', () => {
  assert.equal(
    openInNewTab('<a href="https://a.org/">A</a>', 'new tab'),
    '<a href="https://a.org/" target="_blank" rel="noopener nofollow"><span class="unbroken">A<span class="external" aria-hidden="true"></span></span><span class="visually-hidden"> (new tab)</span></a>',
  );
});

test('a label gets the note, because it replaces the text', () => {
  assert.equal(
    openInNewTab(
      '<a href="https://a.org/" aria-label="A: Site">Site</a>',
      'new tab',
    ),
    '<a href="https://a.org/" aria-label="A: Site (new tab)" target="_blank" rel="noopener nofollow"><span class="unbroken">Site<span class="external" aria-hidden="true"></span></span></a>',
  );
});

test('a picture and a button with its own arrow get no second arrow', () => {
  for (const content of ['<img src="a.jpg">', 'Site <span>↗</span>'])
    assert.ok(
      !openInNewTab(
        `<a href="https://a.org/">${content}</a>`,
        'new tab',
      ).includes('class="external"'),
    );
});

test('links within the site stay in the same tab', () => {
  const html =
    '<link href="https://a.org/"><a href="/en/">Home</a> <a href="#b">B</a> <a href="mailto:a@b.org">C</a>';
  assert.equal(openInNewTab(html, 'new tab'), html);
});

test('only a link marked as `follow` is not `nofollow`', () => {
  const html = openInNewTab(
    '<a href="https://a.org/" rel="follow">A</a>',
    'new tab',
  );
  assert.ok(html.includes('rel="noopener"'));
  assert.ok(!html.includes('follow'));
});
