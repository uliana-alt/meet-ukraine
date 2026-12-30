/**
 * When pages appear on the published site. A page needs both: a text that is
 * `ready`, and a date here that has come. A group without a date stays hidden,
 * and so does a page that is in no group. The local site shows everything.
 *
 * A date is the first day the pages may appear; they do at the next deployment.
 */
export interface Release {
  /** Such as `2027-05-20`, by the calendar in Kyiv. */
  from?: string;
  /** Folder names, such as `chapters/air`. */
  pages: string[];
}

export const releases: Release[] = [
  {
    // The launch
    from: '2026-12-30',
    pages: [
      'chapters/overview',
      'chapters/air',
      'chapters/space',
      'chapters/science',
      'chapters/land',
      'chapters/digital',
      'chapters/democracy',
      'chapters/art',
      'chapters/kyiv',
      'guides/kyiv-or-kiev',
      'guides/ukraine-known-for',
      'cards/mriya',
      'cards/shchedryk',
      'cards/whatsapp',
      'cards/snapchat-masks',
      'cards/black-square',
      'cards/golda-meir',
    ],
  },
  {
    from: '2027-02-02',
    pages: ['guides/ukrainian-language', 'cards/why-ukrainians-speak-russian'],
  },
];

/** Today's date in Kyiv, such as `2027-05-20`. */
export const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Kyiv' }).format();

/**
 * The pages whose day has come. `first` counts groups instead of looking at
 * dates, to see the site as it will be after that many releases.
 */
export function releasedPages(
  list: Release[],
  day: string,
  first?: number,
): Set<string> {
  const out = list.filter(({ from }, index) =>
    first === undefined ? from !== undefined && from <= day : index < first,
  );
  return new Set(out.flatMap(({ pages }) => pages));
}

/** Mistakes in the schedule: unknown pages, pages listed twice, impossible dates. */
export function checkSchedule(list: Release[], known: string[]): string[] {
  const seen = new Set<string>();
  const problems: string[] = [];
  for (const { from, pages } of list) {
    if (from !== undefined) {
      const date = new Date(`${from}T00:00:00Z`);
      if (isNaN(+date) || date.toISOString().slice(0, 10) !== from)
        problems.push(`schedule: "${from}" is not a date like 2027-05-20`);
    }
    for (const page of pages) {
      if (!known.includes(page)) problems.push(`schedule: no page "${page}"`);
      if (seen.has(page)) problems.push(`schedule: "${page}" is listed twice`);
      seen.add(page);
    }
  }
  return problems;
}
