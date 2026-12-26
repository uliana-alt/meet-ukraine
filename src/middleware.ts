import { defineMiddleware } from 'astro:middleware';
import { openInNewTab } from './external-links';
import { defaultLocale, useTranslations } from './i18n';

/** Runs for every page while the site is built, so no link has to remember the rule. */
export const onRequest = defineMiddleware(async ({ params }, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html'))
    return response;
  const t = useTranslations(params.locale ?? defaultLocale);
  return new Response(openInNewTab(await response.text(), t('a11y.newTab')), {
    status: response.status,
    headers: response.headers,
  });
});
