import assert from 'node:assert/strict';
import { test } from 'node:test';
import { unlinkHidden } from '../src/content/links.ts';
import { checkSchedule, releasedPages } from '../src/content/schedule.ts';

const list = [
  { from: '2027-05-20', pages: ['chapters/air'] },
  { from: '2027-05-27', pages: ['cards/gitlab'] },
  { pages: ['cards/pointer'] },
];

test('a page appears on its day, and never without a date', () => {
  assert.deepEqual([...releasedPages(list, '2027-05-19')], []);
  assert.deepEqual([...releasedPages(list, '2027-05-20')], ['chapters/air']);
  assert.deepEqual(
    [...releasedPages(list, '2099-01-01')],
    ['chapters/air', 'cards/gitlab'],
  );
});

test('the site can be seen as it will be after some releases', () => {
  assert.deepEqual([...releasedPages(list, '2020-01-01', 1)], ['chapters/air']);
});

test('mistakes in the schedule are found', () => {
  assert.deepEqual(
    checkSchedule(
      [{ from: '2027-02-30', pages: ['cards/no', 'cards/a', 'cards/a'] }],
      ['cards/a'],
    ),
    [
      'schedule: "2027-02-30" is not a date like 2027-05-20',
      'schedule: no page "cards/no"',
      'schedule: "cards/a" is listed twice',
    ],
  );
});

const hidden = (target: string) => target === 'cards/gitlab';

test('a link to a hidden page becomes text, and others stay', () => {
  assert.equal(
    unlinkHidden(
      '<p>See <a href="../cards/gitlab/">GitLab</a> and <a href="../air/">Air</a>.</p>',
      'digital',
      hidden,
    ),
    '<p>See GitLab and <a href="../air/">Air</a>.</p>',
  );
});

test('a link that is a sentence of its own disappears', () => {
  assert.equal(
    unlinkHidden(
      '<p>It was born here. <a href="../gitlab/">The story</a>.</p>\n<p><a href="../gitlab/">More</a></p>\n<p>End.</p>',
      'cards/pointer',
      hidden,
    ),
    '<p>It was born here.</p>\n<p>End.</p>',
  );
});
