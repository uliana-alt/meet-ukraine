/**
 * Makes links that leave the site open in a new tab, and says so to people
 * who use a screen reader. `note` is that text in the language of the page.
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
      return `<a${named} target="_blank" rel="noopener">${content}${hidden}</a>`;
    },
  );
}
