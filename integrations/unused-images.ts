import { readdir, readFile, rm } from 'node:fs/promises';
import type { AstroIntegration } from 'astro';

/**
 * Astro puts the full-size original of every photo beside the smaller copies
 * that pages show. This takes out of the built site each image that no page,
 * style or script names, so that nothing unused is published.
 */
export default function unusedImages(): AstroIntegration {
  let assets = '_astro';
  return {
    name: 'unused-images',
    hooks: {
      'astro:config:done': ({ config }) => {
        assets = config.build.assets;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const files = await readdir(dir, { recursive: true });
        const texts = await Promise.all(
          files
            .filter((file) => /\.(?:html|css|js|xml|json)$/.test(file))
            .map((file) => readFile(new URL(encodeURI(file), dir), 'utf8')),
        );
        const used = texts.join('\n');
        const unused = files.filter(
          (file) =>
            file.startsWith(`${assets}/`) &&
            /\.(?:jpe?g|png|webp|avif)$/.test(file) &&
            !used.includes(file.slice(file.lastIndexOf('/') + 1)),
        );
        await Promise.all(
          unused.map((file) => rm(new URL(encodeURI(file), dir))),
        );
        logger.info(`${unused.length} unused images left out of the site`);
      },
    },
  };
}
