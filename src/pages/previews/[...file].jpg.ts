import type { APIRoute } from 'astro';
import {
  getPreviewPages,
  outdatedPreviews,
  readPreview,
} from '../../content/previews';

/** Serves the preview images of the visible pages only, so that drafts stay private. */
export async function getStaticPaths() {
  const pages = await getPreviewPages();
  const outdated = outdatedPreviews(pages);
  if (outdated.length > 0 && process.env.PREVIEWS !== 'true')
    console.warn(
      `Run npm run previews. Missing or out of date: ${outdated.join(', ')}`,
    );
  return pages.flatMap(({ id }) =>
    readPreview(id) ? [{ params: { file: id } }] : [],
  );
}

export const GET: APIRoute = ({ params }) => {
  const image = readPreview(params.file ?? '');
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
};
