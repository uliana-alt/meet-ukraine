# Meet Ukraine (working name)

A multilingual, text-led website that introduces Ukraine. See [CLAUDE.md](CLAUDE.md) for the brief.

Requires Node 24.16 or later. New to this? See [RUNNING.md](RUNNING.md) for step-by-step instructions.

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm ci`          | Install dependencies                    |
| `npm run dev`     | Start the local development server      |
| `npm run check`   | Check formatting, linting, types, tests |
| `npm run format`  | Format all files                        |
| `npm run build`   | Build the site into `dist/`             |
| `npm run preview` | Preview the built site                  |

The site name, address and base path are set in `site.config.ts`. To build for a subfolder: `BASE_PATH=/repo-name/ npm run build`.

## Content

Every item is a folder, `src/content/<type>/<slug>/`, with one `shared.yaml` for all languages and one text file per language:

- `chapters` and `cards`: `en.md`, `uk.md` with a title, description and `status: draft` or `ready`
  A chapter's text has one `## Heading` for each section listed in its `shared.yaml`, which sets that section's facts and its optional photo or drawing (`src/components/art`)
- `photos`: `en.yaml`, `uk.yaml` with alt text and an optional caption
- `facts`: `en.yaml`, `uk.yaml` with a label. The value and its sources are in `shared.yaml`

The fields are defined in `src/content/schemas.ts` and `src/content.config.ts`.

Drafts appear in `npm run dev` and `npm run build:drafts`, never in the published site. The build stops if:

- a photo has no author, source or licence
- a `ready` page uses a placeholder photo or an unverified fact, or contains `TODO: verify`
- a photo or fact on a `ready` page has no text in that language
- a chapter's headings do not match the sections in its `shared.yaml`
- a live language lacks a core chapter that is `ready` in English

## Adding a language

1. Add it to `src/i18n/locales.ts` with status `draft`. Draft languages appear only in `npm run dev`.
2. Translate `src/i18n/ui/en.json` into `src/i18n/ui/<code>.json`.
3. Run `npm run build`. It lists everything that is still missing.
4. Change the status to `live` once nothing is missing. Gaps in a live language stop the build.

## Research

Notes for the chapters are in [research/](research/README.md), and all suggested books and links in [SOURCES.md](SOURCES.md).
