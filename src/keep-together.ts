/**
 * Keeps things that belong together on one line, such as “105 metres”,
 * «у Києві» or “An-225”. The rules go by alphabet, not by page language, so a
 * Ukrainian quotation on an English page is right too.
 */
const nbsp = '\u00A0';
const end = '(?![\\p{L}\\d])';
const start = "(?<![\\p{L}\\d’ʼ'-])";

const months =
  'January|February|March|April|May|June|July|August|September|October|November|December';
const units =
  'thousand|million|billion|trillion|per cent|percent|(?:kilo|centi|milli)?met(?:re|er)s?|(?:square|cubic) \\w+|hectares?|tonnes?|tons?|kilograms?|miles?|feet|foot|inches|years?|months?|weeks?|days?|hours?|minutes?|seconds?|degrees|km²?|cm|mm|m²?|kg|t|ha|ft|mph|BC|AD|a\\.m\\.|p\\.m\\.';
const shortUnits = 'км²?|см|мм|м²?|кг|т|га|р\\.|рр\\.|ст\\.|%|°';

/** Each one matches the text before a space that must not break. */
const spaces: [before: string, after: string][] = [
  // «у Києві», «на горі», «не був»: short words lean on the next one.
  [`${start}(?:[авзійоуя]|на|до|за|по|із|зі|не|ні)`, '(?=\\S|$)'],
  // «сховалася б», «той же»: these lean on the word before.
  ['\\p{Script=Cyrillic}', `(?=(?:б|ж|би|же)${end})`],
  // «20 травня», «260 кілометрів», «1892 р.»
  ['\\d', `(?=[а-яіїєґ][а-яіїєґʼ’]{2,}|(?:${shortUnits})${end})`],
  // “20 May”, “260 kilometres”
  ['\\d', `(?=(?:${months}|${units})${end})`],
  [`${start}(?:${months})`, `(?=\\d{1,2}${end})`],
  // “Boeing 747”, but not “In 1989”
  ['\\p{Lu}\\p{L}{3,}', `(?=\\d{1,3}(?![\\d.,]\\d|\\d))`],
  // “Airbus A320neo”
  ['\\p{Lu}\\p{L}{3,}', '(?=\\p{Lu}\\d)'],
  // “Length, m” at the head of a column
  ['\\p{L},', '(?=(?:km²?|m²?|kg|t|ha|км²?|м²?|кг|т|га)\\s*$)'],
  // “Louis XIV”. A single I is left out: in English it is also a word.
  ['\\p{L}', `(?=[IVX]{2,}${end})`],
  // “W. Smith”, «Т. Шевченко»
  [`${start}\\p{Lu}\\.`, '(?=\\p{Lu})'],
  [`${start}(?:Mr|Mrs|Ms|Dr|St|No|вул|див|ім|проф)\\.?`, '(?=[\\p{L}\\d])'],
  ['[№§]', '(?=\\d)'],
  // A line never begins with a dash.
  ['\\S|^', '(?=[—–](?:\\s|$))'],
];
const rules = spaces.map(
  ([before, after]) =>
    new RegExp(
      `(${before}) ${after}`,
      // Only the short Ukrainian words may begin with a capital letter.
      before.includes('[авзійоуя]') ? 'giu' : 'gu',
    ),
);

/** “An-225”, “777-300ER”, “1711–1713” and pronunciations such as “dov-ZHEN-ko”. */
const unbroken =
  /(?<![\p{L}\d-])(?:\p{L}+-\d+\p{L}*|\d+[-–]\d+\p{L}*|(?=[\p{L}-]*\p{Lu}{2})\p{L}+(?:-\p{L}+)+)(?![\p{L}\d-])/gu;

/** Elements left as they are, comments, then single tags. */
const markup =
  /(<(head|script|style|svg|pre|code|textarea|title)\b[\s\S]*?<\/\2>|<!--[\s\S]*?-->|<(?:"[^"]*"|'[^']*'|[^'">])*>)/;

/** In a heading, no line ends with a short English word: “and / the helicopter”. */
const headingRule = new RegExp(
  `(${start}(?:an?|the|and|or|of|in|to|at|on|by|for|with|from)) (?=\\S|$)`,
  'giu',
);

function inText(text: string, heading: boolean) {
  if (!text.trim()) return text;
  const joined = (heading ? [...rules, headingRule] : rules).reduce(
    (result, rule) => result.replace(rule, `$1${nbsp}`),
    text,
  );
  return joined.replace(unbroken, '<span class="unbroken">$&</span>');
}

export function keepTogether(html: string) {
  let result = '';
  let rest = html;
  // Not `h1`: it is so large that two words may not fit on a phone.
  let heading = false;
  for (let match = markup.exec(rest); match; match = markup.exec(rest)) {
    result += inText(rest.slice(0, match.index), heading) + match[0];
    const tag = /^<(\/?)h[23]\b/.exec(match[0]);
    if (tag) heading = !tag[1];
    rest = rest.slice(match.index + match[0].length);
  }
  return result + inText(rest, heading);
}
