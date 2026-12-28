/**
 * Makes links that leave the site open in a new tab, and says so to people
 * who use a screen reader. A link may bring its own `rel`, such as `nofollow`; it is kept. `note` is that text in the language of the page.
 */
export function openInNewTab(html: string, note: string) {
  return html.replace(
    /<a\b([^>]*\shref="https?:\/\/[^>]*)>([\s\S]*?)<\/a>/g,
    (_, attributes: string, content: string) => {
      const labelled = /\saria-label="[^"]*"/.test(attributes);
      const named = attributes.replace(
        /(\saria-label="[^"]*)"/,
        `$1 (${note})"`,
      );
      const hidden = labelled
        ? ''
        : `<span class="visually-hidden"> (${note})</span>`;
      const own = / rel="([^"]*)"/.exec(named)?.[1];
      const rel = own ? `noopener ${own}` : 'noopener';
      const rest = named.replace(/ rel="[^"]*"/, '');
      return `<a${rest} target="_blank" rel="${rel}">${content}${hidden}</a>`;
    },
  );
}
