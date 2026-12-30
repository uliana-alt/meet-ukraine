import { z } from 'astro/zod';

const text = z.string().trim().min(1);

/** YAML reads 1988 as a number and 1988-12-21 as a date, so turn both back into text. */
const partialDate = z.preprocess(
  (value) => {
    if (value instanceof Date) return value.toISOString().slice(0, 10);
    return typeof value === 'number' ? String(value) : value;
  },
  z.union([
    z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Use YYYY or YYYY-MM'),
    z.iso.date(),
  ]),
);

/** Drawings in `src/components/art`. */
export const artNames = [
  'kyiv',
  'weld',
  'europe',
  'exports',
  'cities',
  'referendum',
  'native-language',
  'city-shares',
  'yi',
  'harvest',
  'rus',
  'rankings',
  'country',
  'room',
  'ahead',
  'ages',
  'overlay',
  'mriya',
  'flight',
  'scale',
  'airliners',
  'notes',
  'swallows',
  'chat',
  'masks',
  'vostok',
  'moon',
  'rockets',
  'lamp',
  'xray',
  'thorn',
  'island',
  'route',
  'tubes',
  'sunflower',
  'soil',
  'chumak',
  'field',
  'maidan',
  'news',
  'council',
  'tents',
  'phone',
  'pointer',
  'carousel',
  'vows',
  'books',
  'spread',
  'river',
  'checkbox',
  'square',
  'cushion',
  'keys',
  'petrykivka',
  'stove',
  'petrykivka-map',
  'bilokur-map',
  'ripyn-map',
  'kropyvnytskyi-map',
  'fastiv-map',
  'odesa-map',
  'lavra',
] as const;
export type ArtName = (typeof artNames)[number];

/** These drawings follow the text that explains them. The others come before it. */
export const artAfterText: ArtName[] = [
  'overlay',
  'exports',
  'cities',
  'rus',
  'ages',
];

/** On wide screens these drawings stay in place while the text moves past them. */
export const pinnedArt: ArtName[] = [
  'flight',
  'scale',
  'moon',
  'rockets',
  'thorn',
  'soil',
  'chumak',
  'council',
  'pointer',
];

export const sourceSchema = z.strictObject({
  title: text,
  publisher: text,
  /** Leave out only for sources that are not online, such as books. */
  url: z.url().optional(),
  accessed: partialDate.optional(),
});

/**
 * The most interesting sources of a page by language, by address and in order.
 * Languages without a list of their own get the English one.
 */
export const readSchema = z
  .record(z.string(), z.array(z.url()).min(1).max(5))
  .refine((read) => 'en' in read, 'needs a list for `en`')
  .optional();

export const units = [
  'meter',
  'kilometer',
  'square-kilometer',
  'kilogram',
  'tonne',
  'kilometer-per-hour',
  'percent',
] as const;

const factValue = z.discriminatedUnion('type', [
  z.strictObject({
    type: z.literal('number'),
    value: z.number(),
    unit: z.enum(units).optional(),
  }),
  z.strictObject({ type: z.literal('date'), value: partialDate }),
]);

export type Source = z.infer<typeof sourceSchema>;
export type FactValue = z.infer<typeof factValue>;

/** A number or date, stored once for all languages. */
export const factSchema = z
  .strictObject({
    /** What exactly is claimed, in English. For editors, never published. */
    claim: text,
    value: factValue,
    /** True only after a person has checked the value against the sources. */
    verified: z.boolean(),
    sources: z.array(sourceSchema).default([]),
  })
  .refine((fact) => !fact.verified || fact.sources.length > 0, {
    path: ['sources'],
    message: 'A verified fact needs at least one source',
  });

export const factTextSchema = z.strictObject({ label: text });

export const recordTextSchema = z.strictObject({ title: text, detail: text });

/** Shown at the top of a card. The words are in `i18n/ui`, as `tag.<name>`. */
export const cardTags = [
  'engineering',
  'founders',
  'science',
  'music',
  'art',
  'farming',
  'language',
  /** People, tunes and stories that began here and grew up elsewhere. */
  'born',
] as const;

export const placeSchema = z.strictObject({
  /** Within Ukraine, in degrees. */
  latitude: z.number().min(44).max(53),
  longitude: z.number().min(22).max(41),
  /** Where the name stands beside its dot on the map. */
  label: z.enum(['above', 'below', 'before', 'after']),
  /** Only for the largest cities, which the overview shows on a map of their own. */
  population: z.int().positive().optional(),
  /** The centre of a region: its dot on the map is larger than that of a village. */
  regional: z.boolean().optional(),
});

/** `text` says what happened there, in one sentence. */
export const placeTextSchema = z.strictObject({
  name: text,
  text,
  /** For the largest cities: how old the city is, and what to know about it. */
  age: text.optional(),
  about: text.optional(),
  status: z.enum(['draft', 'ready']),
});

const pronunciations = z.array(
  z
    .strictObject({
      word: text,
      /** The Ukrainian, with its stress marked. */
      ukrainian: text,
      say: text,
      /** The translation, for words and for names that mean something. */
      means: text.optional(),
    })
    .refine(
      ({ word, say }) => word.split(/[ -]/).length === say.split(' ').length,
      'word and say need the same number of parts',
    ),
);

export const pronunciationSchema = z.strictObject({
  status: z.enum(['draft', 'ready']),
  useful: pronunciations,
  places: pronunciations,
  people: pronunciations,
  words: pronunciations,
});

/** `image` is Astro's image helper, passed in by the content config. */
export const photoSchema = <Image extends z.ZodType>(image: Image) =>
  z.discriminatedUnion('kind', [
    z.strictObject({
      kind: z.literal('photo'),
      file: image,
      author: text,
      /** Where the photo comes from, e.g. an archive or website. */
      source: text,
      sourceUrl: z.url().optional(),
      /** For example "CC BY-SA 4.0" or "Used with permission". */
      licence: text,
      licenceUrl: z.url().optional(),
      /** Shows the photo no wider than this many pixels, such as for a small thing like a coin. */
      maxWidth: z.int().positive().optional(),
      /** Changes made to the original, which some licences require us to state. */
      changes: text.optional(),
      /** A work of art whose caption names its maker, so the credit gives only the source. */
      artwork: z.boolean().default(false),
    }),
    /** Stands in for a photo that is not chosen yet. Cannot be published. */
    z.strictObject({
      kind: z.literal('placeholder'),
      width: z.int().positive(),
      height: z.int().positive(),
    }),
  ]);

/** A recording kept here as `audio.mp3`, or a video that YouTube plays after a click. */
export const mediaSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('audio'),
    source: text,
    sourceUrl: z.url(),
    licence: text,
  }),
  z.strictObject({
    kind: z.literal('video'),
    /** The id at the end of the address of the video. */
    youtube: z.string().regex(/^[\w-]{11}$/),
  }),
]);

export const mediaTextSchema = z.strictObject({ title: text, caption: text });

export const photoTextSchema = z.strictObject({
  alt: text,
  caption: text.optional(),
});

/** Text of a chapter or card in one language. Only `ready` text is published. */
export const pageTextSchema = z.strictObject({
  title: text,
  description: text,
  /**
   * How search results and shared links name the page, where the short title
   * says too little by itself. The description stands in for the usual one.
   */
  search: z
    .strictObject({ title: text, description: text.optional() })
    .optional(),
  /** Two or three sentences under the title: what the page is about. */
  /** The title at the top of the page itself, where it differs from the short one used in links. */
  heading: text.optional(),
  intro: text,
  status: z.enum(['draft', 'ready']),
});
