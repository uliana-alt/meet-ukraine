import { defineMiddleware } from 'astro:middleware';
import { openInNewTab } from './external-links';
import { defaultLocale, useTranslations } from './i18n';
import { keepTogether } from './keep-together';

/** Runs for every page while the site is built, so no text has to remember these rules. */
export const onRequest = defineMiddleware(async ({ params }, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html'))
    return response;
  const t = useTranslations(params.locale ?? defaultLocale);
  const html = openInNewTab(await response.text(), t('a11y.newTab'));
  return new Response(keepTogether(html), {
    status: response.status,
    headers: response.headers,
  });
});
