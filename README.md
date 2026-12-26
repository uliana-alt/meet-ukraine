# Meet Ukraine (working name)

A multilingual, text-led website that introduces Ukraine. **Taking over? Start with [HANDOFF.md](HANDOFF.md).** The brief and all rules are in [CLAUDE.md](CLAUDE.md).

Requires Node 24.16 or later. New to this? See [RUNNING.md](RUNNING.md) for step-by-step instructions.

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm ci`               | Install dependencies                    |
| `npm run dev`          | Start the local development server      |
| `npm run check`        | Check formatting, linting, types, tests |
| `npm run format`       | Format all files                        |
| `npm run build`        | Build the site into `dist/`             |
| `npm run build:drafts` | The same, with drafts                   |
| `npm run preview`      | Preview the built site                  |

The site name, address and base path are set in `site.config.ts`. To build for a subfolder: `BASE_PATH=/repo-name/ npm run build`.

## Where things are

```
site.config.ts          Site name, address, search visibility
astro.config.ts         Astro settings and fonts
src/
  content/
    chapters/<slug>/    One folder per chapter: shared.yaml, en.md, uk.md
    cards/<slug>/       “It's actually Ukrainian” cards, the same way
    facts/<slug>/       Numbers and dates, each with its sources
    photos/<slug>/      Photos with author, source and licence (none yet)
    schemas.ts          What each file may contain
    check.ts            Publishing rules that stop the build
    index.ts            How pages read the content
    planned.ts          Working titles shown in drafts
  content.config.ts     Tells Astro about the folders above
  i18n/                 Languages, UI text (ui/<code>.json), number formats
  pages/                One file per kind of page
  layouts/              The frame around every page
  components/           Building blocks, and art/ for the drawings
  styles/               global.css (basics), sky.css (the design), art.css (drawings)
integrations/           Reports missing UI translations during a build
tests/                  Tests for the publishing rules and translation report
research/               Raw notes for the chapters
.github/workflows/      ci.yml checks every push, deploy.yml publishes by hand
```

## Content

Every item is a folder, `src/content/<type>/<slug>/`, with one `shared.yaml` for all languages and one text file per language:

- `chapters` and `cards`: `en.md`, `uk.md` with a title, description, intro and `status: draft` or `ready`
  A chapter's text has one `## Heading` for each section listed in its `shared.yaml`, which sets that section's facts and its optional photo or drawing (`src/components/art`)
  A section can also list `apps`, which shows links to their website and stores. Addresses are in `src/content/apps.ts`
- `photos`: `en.yaml`, `uk.yaml` with alt text and an optional caption
- `records`: the homepage block of firsts and superlatives. `en.yaml`, `uk.yaml` with a title and a detail. The figure, sources and check come from the `fact` named in `shared.yaml`
- `facts`: `en.yaml`, `uk.yaml` with a label. The value and its sources are in `shared.yaml`

The fields are defined in `src/content/schemas.ts` and `src/content.config.ts`.

Drafts appear in `npm run dev` and `npm run build:drafts`, never in the published site. The build stops if:

- a photo has no author, source or licence
- a `ready` page uses a placeholder photo or an unverified fact, or contains `TODO: verify`
- a photo or fact on a `ready` page has no text in that language
- a chapter's headings do not match the sections in its `shared.yaml`
- a live language lacks a core chapter that is `ready` in English

## Adding a chapter

1. Read the notes in `research/<slug>.md` and the editorial rules in [CLAUDE.md](CLAUDE.md).
2. Create `src/content/chapters/<slug>/` with `shared.yaml`, `en.md` and `uk.md`. Copy the shape of `air`. Write the Ukrainian first, then translate it into natural English (rules in `CLAUDE.md`, Localization).
3. Put each number and date that is shown as a figure in `src/content/facts/<slug>/`, with its source and `verified: false`.
4. Keep the source document `../meet-ukraine-sources/<slug>.md` as you go, outside this repository.
5. Give the chapter its colours in `src/styles/sky.css`.
6. Remove its title from `src/content/planned.ts` and update [HANDOFF.md](HANDOFF.md).
7. When a person has checked the facts, set them to `verified: true` and the texts to `status: ready`.

A card works the same way, in `src/content/cards/<slug>/`, with `after` naming the chapter it follows. It can also list `apps`. Give it at least one fact: the build then refuses to publish the card until a person has checked it. The homepage lists all cards by title; the full block appears after the chapter.

## Adding a drawing

1. Add its name to `artNames` in `src/content/schemas.ts`.
2. Draw it as SVG in `src/components/art/Art.astro`. Use `currentcolor` or variables, never fixed text: labels come from `src/i18n/ui/`.
3. To make it follow scrolling, add `data-scroll`. CSS then gets `--p`, from 0 to 1. To keep it in view beside the text on wide screens, add it to `pinnedArt` in `src/content/schemas.ts`.
4. Use it with `art: <name>` in a chapter's or card's `shared.yaml`.

## Adding a language

1. Add it to `src/i18n/locales.ts` with status `draft`. Draft languages appear only in `npm run dev`.
2. Translate `src/i18n/ui/en.json` into `src/i18n/ui/<code>.json`.
3. Run `npm run build`. It lists everything that is still missing.
4. Change the status to `live` once nothing is missing. Gaps in a live language stop the build.

## Conventions

- Folder names (slugs) are short, lower case, in English, with hyphens.
- No UI text in components, no numbers or dates typed by hand where a fact exists, no links that start with `/`.
- CSS uses variables and logical properties (`margin-inline`, not `margin-left`).
- Small commits, with a subject that says what changes: “Add space chapter draft”. Run `npm run check` first.
- Comments explain why, not what.

## Research

Notes for the chapters are in [research/](research/README.md), and all suggested books and links in [SOURCES.md](SOURCES.md).
