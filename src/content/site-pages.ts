import { localePaths } from '../i18n';
import { getPrivacy, getTerms } from './index';

/** One page about the site, in every language that has it. */
export async function getSitePagePaths(name: 'privacy' | 'terms') {
  const get = name === 'privacy' ? getPrivacy : getTerms;
  const pages = (
    await Promise.all(
      (await localePaths()).map(async ({ params }) => {
        const text = await get(params.locale);
        return text ? [{ params, props: { text } }] : [];
      }),
    )
  ).flat();
  const available = pages.map(({ params }) => params.locale);
  return pages.map(({ params, props }) => ({
    params,
    props: { ...props, available },
  }));
}
