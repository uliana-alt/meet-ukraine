/**
 * Marks the letters that differ between a name and its old spelling. In the
 * text, write `**Lviv**, not <span class="old">Lvov</span>` in a list.
 */

/**
 * Which letters are the same: place by place in names of equal length, as in
 * Kyiv and Kiev, and otherwise by the longest common sequence.
 */
function common(a: string[], b: string[]) {
  if (a.length === b.length) {
    const same = new Set([...a.keys()].filter((i) => a[i] === b[i]));
    return [same, same] as const;
  }
  const length = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  );
  const at = (i: number, j: number) => length[i]?.[j] ?? 0;
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      (length[i] ?? [])[j] =
        a[i] === b[j]
          ? at(i + 1, j + 1) + 1
          : Math.max(at(i + 1, j), at(i, j + 1));
  const inA = new Set<number>();
  const inB = new Set<number>();
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) {
      inA.add(i++);
      inB.add(j++);
    } else if (at(i + 1, j) >= at(i, j + 1)) i++;
    else j++;
  }
  return [inA, inB] as const;
}

const mark = (letters: string[], same: Set<number>) =>
  letters
    .map((letter, i) => (same.has(i) ? letter : `<mark>${letter}</mark>`))
    .join('')
    .replaceAll('</mark><mark>', '')
    .replaceAll(' </mark>', '</mark> ');

/** The name may be followed by its pronunciation. */
const pair =
  /<strong>([^<]+?)(\s*<span class="say">[^<]*<\/span>)?<\/strong>((?:(?!<\/li>|<strong>)[\s\S])*?)<span class="old">([^<]+)<\/span>/g;

/** Call it after the pronunciations are added, because it splits the words. */
export const markDifferences = (html: string) =>
  html.replace(
    pair,
    (_, name: string, say = '', between: string, old: string) => {
      const [a, b] = [[...name], [...old]];
      const [inName, inOld] = common(a, b);
      return `<strong>${mark(a, inName)}${say}</strong>${between}<span class="old">${mark(b, inOld)}</span>`;
    },
  );
