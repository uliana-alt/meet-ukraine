# Meet Ukraine (working name)

A multilingual, photo-led website that introduces Ukraine. See [CLAUDE.md](CLAUDE.md) for the brief.

Requires Node 24.16 or later.

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm ci`          | Install dependencies                    |
| `npm run dev`     | Start the local development server      |
| `npm run check`   | Check formatting, linting, types, tests |
| `npm run format`  | Format all files                        |
| `npm run build`   | Build the site into `dist/`             |
| `npm run preview` | Preview the built site                  |

The site name, address and base path are set in `site.config.ts`. To build for a subfolder: `BASE_PATH=/repo-name/ npm run build`.

## Adding a language

1. Add it to `src/i18n/locales.ts` with status `draft`. Draft languages appear only in `npm run dev`.
2. Translate `src/i18n/ui/en.json` into `src/i18n/ui/<code>.json`.
3. Run `npm run build`. It lists everything that is still missing.
4. Change the status to `live` once nothing is missing. Gaps in a live language stop the build.
