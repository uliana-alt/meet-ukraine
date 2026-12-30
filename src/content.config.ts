/**
 * Every item is a folder, `src/content/<type>/<slug>/`, holding `shared.yaml`
 * (the same for all languages) and one text file per language, such as `en.md`.
 */
import { iconNames } from './components/art/icons';
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { appNames } from './content/apps';
import {
  artNames,
  cardTags,
  factSchema,
  factTextSchema,
  pageTextSchema,
  photoSchema,
  photoTextSchema,
  placeSchema,
  placeTextSchema,
  mediaSchema,
  mediaTextSchema,
  pronunciationSchema,
  recordTextSchema,
  readSchema,
  sourceSchema,
} from './content/schemas';

const shared = (type: string) =>
  glob({
    base: `./src/content/${type}`,
    pattern: '*/shared.yaml',
    generateId: ({ entry }) => entry.replace(/\/shared\.yaml$/, ''),
  });

/** Ids look like `air/en`. */
const texts = (type: string, extension: 'md' | 'yaml') =>
  glob({
    base: `./src/content/${type}`,
    pattern: `*/!(shared).${extension}`,
    generateId: ({ entry }) => entry.replace(/\.\w+$/, ''),
  });

export const collections = {
  chapters: defineCollection({
    loader: shared('chapters'),
    schema: z.strictObject({
      order: z.int().nonnegative(),
      /** A language can only be live when it has all core chapters. */
      core: z.boolean(),
      cover: reference('photos').optional(),
      art: z.enum(artNames).optional(),
      /** A simpler drawing for the tiles that lead here, if `art` is too detailed or missing. */
      teaser: z.enum([...artNames, ...iconNames]).optional(),
      /** A photo between the intro and the first words of a chapter. */
      leadPhoto: reference('photos').optional(),
      /** Works of art that hang side by side under the title, instead of the drawing. */
      gallery: z.array(reference('photos')).default([]),
      /** Opens the page with a long branch whose blossoms lead to its sections. */
      branch: z.boolean().default(false),
      /** A drawing beside the story that comes before the first heading. */
      leadArt: z.enum(artNames).optional(),
      /** One per `## Heading` in the text files, in the same order. */
      sections: z
        .array(
          z.strictObject({
            photo: reference('photos').optional(),
            /** More photos, in a row under the text. */
            album: z.array(reference('photos')).default([]),
            art: z.enum(artNames).optional(),
            facts: z.array(reference('facts')).default([]),
            /** The section looks like the art it tells about. */
            world: z
              .enum([
                'petrykivka',
                'bilokur',
                'ripyn',
                'malevych',
                'delaunay',
                'archipenko',
                'narbut',
                'beasts',
              ])
              .optional(),
            /** Links to the apps this section mentions. */
            apps: z.array(z.enum(appNames)).default([]),
          }),
        )
        .min(1),
      /** Sources for claims made in the text itself. */
      sources: z.array(sourceSchema).default([]),
      read: readSchema,
    }),
  }),
  chapterTexts: defineCollection({
    loader: texts('chapters', 'md'),
    schema: pageTextSchema,
  }),

  /** "It's actually Ukrainian" cards. */
  cards: defineCollection({
    loader: shared('cards'),
    schema: z.strictObject({
      /** The chapter this card follows. Leave it out for a card that only a guide leads to. */
      after: reference('chapters').optional(),
      /** The card this one comes straight after in “Read next”. */
      follows: reference('cards').optional(),
      /** What the page is about. Only `famous` ones join the homepage. */
      kind: z.enum(['famous', 'person', 'story', 'answer']).default('famous'),
      /** The guide that leads to this card. The card links back to it. */
      guide: reference('guides').optional(),
      /** Its place among the cards the homepage shows first. The others take turns. */
      home: z.int().positive().optional(),
      tags: z.array(z.enum(cardTags)).min(1),
      photo: reference('photos').optional(),
      art: z.enum([...artNames, ...iconNames]).optional(),
      /** A simpler drawing for the tiles that lead here, if `art` is too detailed or missing. */
      teaser: z.enum([...artNames, ...iconNames]).optional(),
      /** A large photo at the top of the page, instead of the drawing. */
      cover: reference('photos').optional(),
      /** Photos shown where the text says `<!-- photos: one, two -->`. */
      album: z.array(reference('photos')).default([]),
      facts: z.array(reference('facts')).default([]),
      /** Dated facts, shown on a line in this order. */
      timeline: z.array(reference('facts')).default([]),
      /** Links to the apps the card mentions. */
      apps: z.array(z.enum(appNames)).default([]),
      sources: z.array(sourceSchema).default([]),
      read: readSchema,
    }),
  }),
  cardTexts: defineCollection({
    loader: texts('cards', 'md'),
    schema: pageTextSchema,
  }),

  /** Pages that answer a question people type into search engines. */
  guides: defineCollection({
    loader: shared('guides'),
    schema: z.strictObject({
      order: z.int().positive(),
      /** Facts the text relies on. They are not shown, but must be verified. */
      facts: z.array(reference('facts')).min(1),
      /** A drawing between the intro and the text. */
      art: z.enum(artNames).optional(),
      /** A simpler drawing for the tiles that lead here, if `art` is too detailed or missing. */
      teaser: z.enum([...artNames, ...iconNames]).optional(),
      /** Photos shown where the text says `<!-- photos: one, two -->`. */
      album: z.array(reference('photos')).default([]),
      /** One for each `##`, if given: a drawing, and a small one for each `###`. */
      sections: z
        .array(
          z.strictObject({
            art: z.enum(artNames).optional(),
            tiles: z.array(z.enum(iconNames)).default([]),
          }),
        )
        .optional(),
      sources: z.array(sourceSchema).default([]),
      read: readSchema,
    }),
  }),
  guideTexts: defineCollection({
    loader: texts('guides', 'md'),
    schema: pageTextSchema,
  }),

  facts: defineCollection({ loader: shared('facts'), schema: factSchema }),
  factTexts: defineCollection({
    loader: texts('facts', 'yaml'),
    schema: factTextSchema,
  }),

  /** Homepage block: what Ukraine is first, largest or deepest in. */
  records: defineCollection({
    loader: shared('records'),
    schema: z.strictObject({
      order: z.int().positive(),
      /** Gives the record its figure, its sources and its check. */
      fact: reference('facts'),
      /** The chapter that tells the story. */
      chapter: reference('chapters').optional(),
      /** A page of its own, if it has one. It is linked instead of the chapter. */
      card: reference('cards').optional(),
    }),
  }),
  recordTexts: defineCollection({
    loader: texts('records', 'yaml'),
    schema: recordTextSchema,
  }),

  /** Places on the map, with the pages that tell their stories. */
  places: defineCollection({
    loader: shared('places'),
    schema: placeSchema.extend({
      chapters: z.array(reference('chapters')),
      cards: z.array(reference('cards')),
    }),
  }),
  placeTexts: defineCollection({
    loader: texts('places', 'yaml'),
    schema: placeTextSchema,
  }),

  /** Pages about the site itself, such as `privacy`. */
  pages: defineCollection({
    loader: texts('pages', 'md'),
    schema: pageTextSchema,
  }),

  /** How to say Ukrainian names, one file for each language that needs it. */
  pronunciation: defineCollection({
    loader: glob({ base: './src/content/pronunciation', pattern: '*.yaml' }),
    schema: pronunciationSchema,
  }),

  photos: defineCollection({
    loader: shared('photos'),
    schema: ({ image }) => photoSchema(image()),
  }),
  photoTexts: defineCollection({
    loader: texts('photos', 'yaml'),
    schema: photoTextSchema,
  }),

  /** Recordings and videos, shown where a card says `<!-- media: name -->`. */
  media: defineCollection({ loader: shared('media'), schema: mediaSchema }),
  mediaTexts: defineCollection({
    loader: texts('media', 'yaml'),
    schema: mediaTextSchema,
  }),
};
