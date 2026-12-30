/** A small arrow after the text shows that the link leads to another site. */
const arrow = '<span class="external" aria-hidden="true"></span>';

/** The arrow never stands alone on a new line, so the last word goes with it. */
function withArrow(content: string) {
  // Pictures need no arrow, and the buttons of apps have their own.
  if (/<(?:img|picture|svg)\b|↗/.test(content)) return content;
  const last = /[^\s<>]{1,24}$/.exec(content)?.[0];
  return last && !/[^\s<>]$/.test(content.slice(0, -last.length))
    ? `${content.slice(0, -last.length)}<span class="unbroken">${last}${arrow}</span>`
    : content + arrow;
}

/**
 * Makes links that leave the site open in a new tab, shows an arrow beside
 * them, and says so to people who use a screen reader: `note` is that text in
 * the language of the page. Every such link is `nofollow`, unless it is written
 * with `rel="follow"`.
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
      const rel = own === 'follow' ? 'noopener' : 'noopener nofollow';
      const rest = named.replace(/ rel="[^"]*"/, '');
      return `<a${rest} target="_blank" rel="${rel}">${withArrow(content)}${hidden}</a>`;
    },
  );
}
