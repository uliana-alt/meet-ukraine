interface Page {
  path: string;
}

/**
 * The page to read after this one. The last leads back to the first, so that
 * a reader never comes to a dead end.
 */
export function pageAfter<T extends Page>(
  pages: T[],
  path: string,
): T | undefined {
  const index = pages.findIndex((page) => page.path === path);
  const next = pages[(index + 1) % pages.length];
  return next?.path === path ? undefined : next;
}
