/**
 * Takes away links to pages readers cannot open yet. A link inside a sentence
 * becomes plain text. A link that is a sentence of its own at the end of a
 * paragraph (“From Sikorsky to Mriya: aviation in Ukraine”) goes altogether.
 *
 * `path` is the page's own address after the language, such as `cards/mriya`.
 */
export function unlinkHidden(
  html: string,
  path: string,
  isHidden: (target: string) => boolean,
): string {
  const page = new URL(`http://site/${path}/`);
  return html
    .replace(
      /<a href="(\.\.?\/[^"]*)"[^>]*>([^]*?)<\/a>(\.?)/g,
      (link, href: string, words: string, stop: string, at: number) => {
        const target = new URL(href, page).pathname.replace(/^\/|\/$/g, '');
        if (!isHidden(target)) return link;
        const alone =
          /(<p>|[.!?]|[.!?][”»])\s*$/.test(html.slice(0, at)) &&
          /^\s*<\/p>/.test(html.slice(at + link.length));
        return alone ? '' : words + stop;
      },
    )
    .replace(/\s+<\/p>/g, '</p>')
    .replace(/<p><\/p>\s*/g, '');
}
