/**
 * Images shown when a page is shared on social media, in `src/previews/`.
 * `npm run previews` makes them again after a title or a drawing changes.
 */
import { siteConfig } from '../../site.config';
import { existsSync, readFileSync } from 'node:fs';
import { activeLocales, useTranslations } from '../i18n';
import {
  getCards,
  getHomeCards,
  getChapters,
  getGuides,
  getPlaces,
  getPronunciation,
} from './index';
import type { IconName } from '../components/art/icons';
import type { ArtName } from './schemas';

export interface PreviewPage {
  /** Such as `en/cards/captcha`. The homepage is `en/home`. */
  id: string;
  locale: string;
  title: string;
  label?: string;
  art?: ArtName | IconName;
  /** Shows the outline of Ukraine instead of a drawing. */
  map?: boolean;
}

const list = 'src/previews/pages.json';

/** Interactive drawings do not fit a sharing picture, so another stands in. */
const standIns: Partial<Record<ArtName, ArtName>> = {
  room: 'lamp',
  rankings: 'mriya',
};
const pictureFor = (art?: ArtName) => art && (standIns[art] ?? art);

/** What an image shows. When this changes, the image is out of date. */
export const contentOf = ({ title, label, art, map }: PreviewPage) =>
  [title, label, art, map && 'map'].filter(Boolean).join(' | ');

/** The pages whose image is missing or shows an older title or drawing. */
export function outdatedPreviews(pages: PreviewPage[]) {
  const made: Record<string, string> = existsSync(list)
    ? JSON.parse(readFileSync(list, 'utf8'))
    : {};
  return pages
    .filter((page) => !hasPreview(page.id) || made[page.id] !== contentOf(page))
    .map(({ id }) => id);
}

const fileOf = (id: string) => `src/previews/${id}.jpg`;

export const previewId = (locale: string, path: string) =>
  `${locale}/${path || 'home'}`;

export const hasPreview = (id: string) => existsSync(fileOf(id));

export const readPreview = (id: string) =>
  hasPreview(id) ? readFileSync(fileOf(id)) : undefined;

export async function getPreviewPages(): Promise<PreviewPage[]> {
  const pages = await Promise.all(
    activeLocales.map(async ({ code: locale }) => {
      const t = useTranslations(locale);
      const list: Omit<PreviewPage, 'id' | 'locale'>[] = [];
      const paths: string[] = [];
      const add = (path: string, page: (typeof list)[number]) => {
        paths.push(path);
        list.push(page);
      };
      add('', { title: t('home.intro'), art: 'mriya' });
      for (const { slug, text, shared } of await getChapters(locale))
        add(slug, { title: text.data.title, art: shared.data.art });
      for (const { slug, text, shared } of await getCards(locale))
        add(`cards/${slug}`, {
          title: text.data.title,
          label: t(`card.${shared.data.kind}`),
          art: shared.data.art,
        });
      if ((await getHomeCards(locale)).hasMore)
        add('cards', { title: t('cards.title') });
      for (const { slug, text, shared } of await getGuides(locale))
        add(`guides/${slug}`, {
          title: text.data.title,
          art: pictureFor(shared.data.art),
        });
      if (siteConfig.showMap && (await getPlaces(locale)).length > 0)
        add('map', { title: t('map.title'), map: true });
      if (await getPronunciation(locale))
        add('pronunciation', { title: t('pronunciation.title') });
      return list.map((page, i) => ({
        ...page,
        id: previewId(locale, paths[i] ?? ''),
        locale,
      }));
    }),
  );
  return pages.flat();
}
