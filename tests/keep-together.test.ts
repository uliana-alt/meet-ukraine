import assert from 'node:assert/strict';
import { test } from 'node:test';
import { keepTogether } from '../src/keep-together.ts';

/** Shows each space that cannot break as `_`. */
const shown = (html: string) => keepTogether(html).replaceAll('\u00A0', '_');

test('short Ukrainian words stay with the next word', () => {
  assert.equal(shown('І в Києві, і на горі'), 'І_в_Києві, і_на_горі');
  assert.equal(shown('у <a href="b c">Києві</a>'), 'у_<a href="b c">Києві</a>');
  assert.equal(shown('Він сховався б там'), 'Він сховався_б там');
});

test('numbers stay with what they count', () => {
  assert.equal(shown('13 червня 1892 р.'), '13_червня 1892_р.');
  assert.equal(shown('On 31 December 1989'), 'On 31_December 1989');
  assert.equal(shown('105.5 metres down'), '105.5_metres down');
  assert.equal(shown('In 1989 people sang'), 'In 1989 people sang');
  assert.equal(
    shown('a Boeing 747 and Louis XIV'),
    'a Boeing_747 and Louis_XIV',
  );
  assert.equal(shown('Airbus A320neo'), 'Airbus_A320neo');
  assert.equal(shown('<th>Length, m</th>'), '<th>Length,_m</th>');
  assert.equal(shown('<th>маса, т</th>'), '<th>маса,_т</th>');
});

test('in English headings short words stay with the next word', () => {
  assert.equal(
    shown('<h2>Sikorsky and the helicopter in a yard</h2><p>in the yard</p>'),
    '<h2>Sikorsky and_the_helicopter in_a_yard</h2><p>in the yard</p>',
  );
});

test('a line never begins with a dash', () => {
  assert.equal(shown('Київ — місто'), 'Київ_— місто');
});

test('names with a hyphen, ranges and pronunciations are not broken', () => {
  for (const word of [
    'An-225',
    'Ан-225',
    '777-300ER',
    '1711–1713',
    'dov-ZHEN-ko',
  ])
    assert.equal(shown(word), `<span class="unbroken">${word}</span>`);
  assert.equal(shown('well-known'), 'well-known');
});

test('code, drawings, page titles and attributes are left alone', () => {
  for (const html of [
    '<script>if (1 < 2) a = "у Києві"</script>',
    '<svg><text>5 км</text></svg>',
    '<title>У Києві</title>',
    '<img alt="у Києві > 5 км">',
  ])
    assert.equal(keepTogether(html), html);
});
