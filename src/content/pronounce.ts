/**
 * Adds a pronunciation after a Ukrainian name or word the first time it
 * appears on a page. The words come from `pronunciation/<code>.yaml`.
 */
export interface Pronunciation {
  /** As written in the text, such as `Taras Shevchenko`. */
  word: string;
  /** How to say it, with one part for each part of `word`. */
  say: string;
}

/** Also skipped: other languages (`lang`) and names marked with `data-silent`. */
const skipped = /^(h[1-6]|code|pre)$/;
const key = (word: string) => word.toLowerCase();

const escapeHtml = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function createPronouncer(entries: Pronunciation[]) {
  const sounds = new Map<string, string>();
  /** Words that begin a longer name, such as `Viktor`. */
  const beginnings = new Set<string>();
  for (const { word, say } of entries) {
    const words = word.split(/[ -]/);
    const parts = say.split(' ');
    if (words.length !== parts.length)
      throw new Error(`"${word}" and "${say}" have different numbers of parts`);
    words.forEach((part, i) => {
      if (i < words.length - 1) beginnings.add(key(part));
      // The first letter may be a capital only at the start of a sentence.
      if (!sounds.has(key(part))) sounds.set(key(part), parts[i] ?? '');
    });
  }
  // Neighbouring words, such as a first name and a surname, share one note.
  const list = [...sounds.keys()].sort((a, b) => b.length - a.length).join('|');
  const pattern = new RegExp(
    `(?<![\\p{L}-])((?:${list})(?:[ -](?:${list}))*)(?:['’]s)?(?![\\p{L}])[”’]?`,
    'giu',
  );
  const seen = new Set<string>();

  /** Takes a piece of HTML and returns it with pronunciations. Call it in page order. */
  const inHtml = (html: string) => {
    if (sounds.size === 0) return html;
    let skipping = '';
    let depth = 0;
    const parts = html.split(/(<[^>]+>)/).map((part) => {
      if (!part.startsWith('<')) {
        if (skipping) return part;
        return part.replace(pattern, (match, run: string, at: number) => {
          const words = run.split(/[ -]/).map(key);
          // Half of someone else's name: the same first name, another surname.
          const next = part.slice(at + match.length);
          if (beginnings.has(words.at(-1) ?? '') && /^ \p{Lu}/u.test(next))
            return match;
          if (words.every((word) => seen.has(word))) return match;
          words.forEach((word) => seen.add(word));
          const say = words.map((word) => sounds.get(word)).join(' ');
          // “Shchek (SHCHEK)” would tell the reader nothing.
          if (key(say) === words.join(' ')) return match;
          return `${match} <span class="say">(${say})</span>`;
        });
      }
      const [, closing, tag = ''] = /^<(\/?)([\w-]+)/.exec(part) ?? [];
      if (skipping) {
        if (tag === skipping) depth += closing ? -1 : 1;
        if (depth === 0) skipping = '';
      } else if (
        !closing &&
        (skipped.test(tag) || / (lang=|data-silent)/.test(part))
      ) {
        skipping = tag;
        depth = 1;
      }
      return part;
    });
    return (
      parts
        .join('')
        // “Shchedryk” (shcheh-DRIHK) («Щедрик») needs only one pair of brackets.
        .replace(
          / <span class="say">\(([^)]+)\)<\/span>((?:<\/\w+>)?) \((<span lang="uk">[^<]*<\/span>)\)/g,
          '$2 ($3, <span class="say">$1</span>)',
        )
    );
  };

  return {
    inHtml,
    /** The same for plain text, which it also makes safe to use as HTML. */
    inText: (text: string) => inHtml(escapeHtml(text)),
  };
}
