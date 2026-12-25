# Meet Ukraine (working name)

A multilingual, photo-led website that introduces Ukraine. See [CLAUDE.md](CLAUDE.md) for the brief.

Requires Node 24.16 or later.

| Command           | What it does                        |
| ----------------- | ----------------------------------- |
| `npm ci`          | Install dependencies                |
| `npm run dev`     | Start the local development server  |
| `npm run check`   | Check formatting, linting and types |
| `npm run format`  | Format all files                    |
| `npm run build`   | Build the site into `dist/`         |
| `npm run preview` | Preview the built site              |

The site name, address and base path are set in `site.config.ts`. To build for a subfolder: `BASE_PATH=/repo-name/ npm run build`.
