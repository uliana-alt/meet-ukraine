# Meet Ukraine (working name)

A multilingual, text-led website that introduces Ukraine. **Taking over? Start with [HANDOFF.md](HANDOFF.md).** The brief and all rules are in [CLAUDE.md](CLAUDE.md).

Requires Node 24.16 or later. New to this? See [RUNNING.md](RUNNING.md) for step-by-step instructions.

| Command                 | What it does                                                                |
| ----------------------- | --------------------------------------------------------------------------- |
| `npm ci`                | Install dependencies                                                        |
| `npm run dev`           | Start the local development server                                          |
| `npm run check`         | Check formatting, linting, types, tests                                     |
| `npm run format`        | Format all files                                                            |
| `npm run build`         | Build the site into `dist/`                                                 |
| `npm run build:drafts`  | The same, with drafts                                                       |
| `npm run preview`       | Preview the built site                                                      |
| `npm run check:site`    | Check the built site: links, gaps, phone width, accessibility. Needs Chrome |
| `npm run check:sources` | Ask whether pages on other sites still exist. Runs monthly on GitHub        |

The site name, address and base path are set in `site.config.ts`. To build for a subfolder: `BASE_PATH=/repo-name/ npm run build`.

## Where things are

```
site.config.ts          Site name, address, search visibility
astro.config.ts         Astro settings and fonts
src/
  content/
    chapters/<slug>/    One folder per chapter: shared.yaml, en.md, uk.md
    cards/<slug>/       “It's actually Ukrainian” cards, the same way
    guides/<slug>/      Answers to questions people search for, the same way
    facts/<slug>/       Numbers and dates, each with its sources
    pages/<slug>/       Pages about the site itself: privacy, terms of use
    places/<slug>/      Places on the map, with the pages that mention them
    pronunciation/      How to say Ukrainian names, one file per language that needs it
    photos/<slug>/      Photos with author, source and licence
    media/<slug>/       Recordings (audio.mp3) and YouTube videos, which load only after a click
    schemas.ts          What each file may contain
    check.ts            Publishing rules that stop the build
    index.ts            How pages read the content
  content.config.ts     Tells Astro about the folders above
  i18n/                 Languages, UI text (ui/<code>.json), number formats
  pages/                One file per kind of page
  layouts/              The frame around every page
  components/           Building blocks, and art/ for the drawings
  previews/             Images for shared links, made by `npm run previews`
  styles/               global.css (basics), sky.css (the design), art.css (drawings)
public/                 The site's icon
scripts/                previews.ts makes the images for shared links
integrations/           Reports missing UI translations during a build
tests/                  Tests for the publishing rules and translation report
research/               Raw notes for the chapters
.github/workflows/      ci.yml checks every push, deploy.yml publishes the branch `live`, by hand and every Tuesday
```

## Content

Every item is a folder, `src/content/<type>/<slug>/`, with one `shared.yaml` for all languages and one text file per language:

- `chapters` and `cards`: `en.md`, `uk.md` with a title, a longer `heading` for the top of a chapter's own page, description, intro and `status: draft` or `ready`
  A chapter's text has one `## Heading` for each section listed in its `shared.yaml`, which sets that section's facts and its optional photo or drawing (`src/components/art`)
  A section can also list `apps`, which shows links to their website and stores. Addresses are in `src/content/apps.ts`
- `photos`: `en.yaml`, `uk.yaml` with alt text and an optional caption
- `guides`: answers to what people search for. With `sections` in `shared.yaml` (one for each `##`), every `###` becomes a tile with a small drawing from `src/components/art/icons.ts`, and a section can have an `art` of its own. See `ukrainian-inventions`
- `records`: the homepage block of firsts and superlatives. `en.yaml`, `uk.yaml` with a title and a detail. The figure, sources and check come from the `fact` named in `shared.yaml`
- `sources` of a chapter, card or guide lists everything the text relies on. `read` below it names up to five worth reading, by language: these are shown under “Find out more”, and the rest is folded. A page with more than five sources needs it
- `facts`: `en.yaml`, `uk.yaml` with a label. The value and its sources are in `shared.yaml`

The fields are defined in `src/content/schemas.ts` and `src/content.config.ts`.

Publication dates are in `src/content/schedule.ts`. A page is published when its text is `ready` and its day has come. Links to pages that are not out yet become plain text (`src/content/links.ts`). `npm run build:launch` builds the site as it will be on the first day, into `dist-launch/`.

Drafts appear in `npm run dev` and `npm run build:drafts`, never in the published site. The build stops if:

- a photo has no author, source or licence
- a `ready` page uses a placeholder photo or an unverified fact, or contains `TODO: verify`
- a photo or fact on a `ready` page has no text in that language
- a chapter's headings do not match the sections in its `shared.yaml`
- a live language lacks a core chapter that is `ready` in English

## Adding a chapter

1. Read the notes in `research/<slug>.md` and the editorial rules in [CLAUDE.md](CLAUDE.md).
2. Create `src/content/chapters/<slug>/` with `shared.yaml`, `en.md` and `uk.md`. Copy the shape of `air`. Write the Ukrainian first, then translate it into natural English (rules in `CLAUDE.md`, Localization).
3. Put each number and date that is shown as a figure in `src/content/facts/<slug>/`, with its source and `verified: false`. A section's photo and drawing appear after its first paragraph, and the photos in `album` after its text, one under another, never side by side. In a table, make the first cell bold (`**…**`) to colour a row about Ukraine.
4. Keep the source document `../meet-ukraine-sources/<slug>.md` as you go, outside this repository.
5. Give the chapter its colours in `src/styles/sky.css`.
6. Add its new Ukrainian names and words to `src/content/pronunciation/en.yaml`, with the stress checked in a Ukrainian source. The pages then show the pronunciation at the first appearance by themselves. To leave it out in one place, such as a list of names, wrap the name: `<span data-silent>Kulish</span>`.
7. Add its places to `src/content/places/`, with coordinates from Wikidata.
8. Add `search` with a title of up to 60 characters and a description of up to 160, and run `npm run previews`.
9. Update [HANDOFF.md](HANDOFF.md).
10. A figure or date found word for word in an official source may be set to `verified: true` by whoever checked it, Claude included; keep the passage in the source document. Where the source is weak or sources disagree, the owner decides. When the owner has approved the texts, set them to `status: ready`.

A card works the same way, in `src/content/cards/<slug>/`, with `after` naming the chapter it follows. A card that only a guide leads to, such as each invention, has `guide` instead. Its `art` can be a small drawing from `icons.ts`. `kind` says what a card is about: `famous` (the default, shown on the homepage), `person` or `story`. It can also list `apps`. `tags` are shown at the top, such as “Ukrainian engineering”: choose from `cardTags` in `src/content/schemas.ts`, and add the words to `src/i18n/ui/` for a new one. Give it at least one fact: the build then refuses to publish the card until a person has checked it. The homepage shows six `famous` cards: those with `home` 1 to 3 always, and three others that change on every visit (`getHomeCards`); the page `cards` lists them all; the full block appears after the chapter.

A guide, in `src/content/guides/<slug>/`, answers a question people type into search engines, such as “What is Ukraine known for?”. Its text links to the chapters and cards that tell the full story, with relative links (`../../air/`). List every fact it relies on in `facts`: they are not shown as figures, but the guide cannot be published until they are verified. `art` in its `shared.yaml` puts a drawing under the intro. For a short story set apart, write it between `<aside>` and `</aside>`, with an empty line after the first and before the second. A quotation is a `>` block, with its author in a second paragraph. Links to social networks are plain cards (`<ul class="networks">`): never embed posts, because the networks' scripts set cookies.

## Adding a drawing

1. Add its name to `artNames` in `src/content/schemas.ts`.
2. Draw it as SVG in `src/components/art/Art.astro`. Use `currentcolor` or variables, never fixed text: labels come from `src/i18n/ui/`.
3. To make it follow scrolling, add `data-scroll`. CSS then gets `--p`, from 0 to 1. To keep it in view beside the text on wide screens, add it to `pinnedArt` in `src/content/schemas.ts`.
4. Use it with `art: <name>` in a chapter's or card's `shared.yaml`.

## Search engines and shared links

- `search` in a text file gives the title and description for search results and shared links. They say plainly what the page is about, with the names people search for. Without it, the usual title and description are used.
- `src/layouts/BaseLayout.astro` adds the language links, the canonical address, the preview image and structured data (schema.org) to every page.
- Preview images are JPGs in `src/previews/`. Run `npm run previews` after changing a title or an opening drawing. The build says when an image is missing or out of date. It needs Chrome (set `CHROME_PATH` if it is not found), builds the site with drafts and then removes `dist/`. Images of drafts are not published.
- `indexable` in `site.config.ts` keeps the site out of search engines until launch.

## Statistics

Cloudflare Web Analytics counts visits. The domain is at Cloudflare, which adds its script by itself when the domain is proxied through it, so `analyticsToken` in `site.config.ts` stays empty. Without the proxy, set the token there: the script then runs on the published site only. With a token, the build stops if there is no `contact` or if the privacy page (`src/content/pages/privacy/`) is not `ready` in every live language. If the service changes, change that page too.

## Adding a language

1. Add it to `src/i18n/locales.ts` with status `draft`. Draft languages appear only in `npm run dev`.
2. Translate `src/i18n/ui/en.json` into `src/i18n/ui/<code>.json`.
3. If its readers need help with Ukrainian names, add `src/content/pronunciation/<code>.yaml`, spelled by the rules of that language.
4. Run `npm run build`. It lists everything that is still missing.
5. Change the status to `live` once nothing is missing. Gaps in a live language stop the build.

## Conventions

- Folder names (slugs) are short, lower case, in English, with hyphens.
- No UI text in components, no numbers or dates typed by hand where a fact exists, no links that start with `/`.
- Links to other sites open in a new tab. `src/middleware.ts` does this for every page, so write plain links. They are all `nofollow`; for an exception write `<a href="…" rel="follow">`. Links within the site stay in the same tab.
- Write ordinary spaces and hyphens. `src/keep-together.ts` keeps «у Києві», “105 metres”, “An-225” and the like on one line on every page. Add new cases there, with a test.
- CSS uses variables and logical properties (`margin-inline`, not `margin-left`).
- Small commits, with a subject that says what changes: “Add space chapter draft”. Run `npm run check` first.
- Comments explain why, not what.

## Research

Notes for the chapters are in [research/](research/README.md), and all suggested books and links in [SOURCES.md](SOURCES.md).
