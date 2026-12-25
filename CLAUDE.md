# Ukraine website: project brief

A multilingual website, led by its writing, that introduces Ukraine to foreigners who know almost nothing about it.
This file is the source of truth. Items under "Open decisions" are not settled: ask, don't assume.

## Goal

The reader should fall in love with Ukraine and feel respect and admiration for it.
The site must build one coherent picture of the country, connected to what readers already know about other countries. It must not feel like a pile of unrelated facts.

Working concept: «Україна — країна мрії». Main visual symbol: the Mriya (An-225) aircraft.
The dream idea belongs only to this overall concept and to the Mriya aircraft. Chapters are about what people actually built.

## Editorial rules

- Present Ukraine as a successful country, never as a victim. That includes not framing it as a victim whose achievements others took credit for.
- Never frame chapters as "dreams". Ukrainians didn't dream, they made it real.
- No downbeat topics such as Chornobyl. Mriya's destruction in 2022 gets one line, no more.
- No chapters on hospitality, food, sport or Eurovision. Sports champions can appear as fact cards.
- Chapters are concrete and focused. Do not group them into parts.
- **The text is the main attraction.** We have no exclusive photos, so the writing must be outstanding: real scenes, people and surprising details, a clear rhythm, and emphasis where it counts. Photos support it.
- Chapters are full stories, not captions. Sections may have no photo.
- Never use Russian: not in content, UI, locales, placeholders or sample text.
- Use Ukrainian-based spellings: Kyiv, Chornozem, Mriya. Keep established English forms of personal names (Sikorsky). Exception: use "Korolov", and mention the familiar spelling "Korolyov" once so readers recognise him.
- Every number, date, record and "first" or "largest" claim needs a source. Never invent facts, quotes or sources. Mark anything unverified `TODO: verify` and keep it out of the published build.

## Chapters

| # | Slug | Content |
|---|---|---|
| 0 | `overview` | Ukraine in world context: area, population and so on, compared with other countries in a lively, interactive way |
| 1 | `democracy` | Cossacks, Pylyp Orlyk's Constitution, Revolution on Granite, Orange Revolution, Revolution of Dignity |
| 2 | `land` | Working title «Чорнозем». Historical export records (e.g. sugar), breadbasket of Europe, Africa and the world |
| 3 | `science` | Mechnikov, Waksman, Puluj and others |
| 4 | `space` | Korolov, Kondratyuk and others; Ukrainian-made parts for the space industry |
| 5 | `air` | Sikorsky, Antonov, Mriya |
| 6 | `digital` | Digital nation |
| 7 | `art` | Avant-garde, Petrykivka. May later become fact cards instead of a chapter |

The order above is provisional. Titles are working titles.

Between chapters: "It's actually Ukrainian" cards, each showing that something famous is Ukrainian. Shchedryk (Carol of the Bells) is one of these, not a chapter.

Extras: a map and a pronunciation glossary (audio later).

## Tech stack

- Astro, static output, TypeScript strict. Check the current Astro docs before choosing APIs; do not rely on memory.
- Hosted on GitHub Pages, deployed with GitHub Actions using the official `withastro/action`.
- Chapters in content collections, as Markdown or MDX.
- Minimal client-side JavaScript. Use interactive islands only where they add something, such as the country comparison.
- No backend, no database, no CMS.

### GitHub Pages constraints

- Published site: 1 GB maximum. Bandwidth: about 100 GB a month (soft limit).
- No server code, so no server-side redirects or language detection.
- Not for online shops or mainly commercial sites.
- On GitHub's free plan the repository must be public. Never commit secrets, private contacts, unlicensed photos or confidential drafts.
- Until a custom domain is set, the site may be served from `/<repo-name>/`. Keep `site` and `base` in one config place and never hard-code root-relative links.

## Localization

Launch languages: English (`en`, default) and Ukrainian (`uk`, not `ua`). Many more will follow, so adding a language must not require changing components.

- Every language has a URL prefix: `/en/...`, `/uk/...`. The root `/` sends visitors to `/en/`.
- One file per chapter per language, e.g. `src/content/chapters/air/en.md` and `uk.md`. Data shared by all languages goes in `shared.yaml` beside them.
- UI strings in one JSON file per language. No hard-coded UI text in components.
- Shared facts (numbers, dates, sources, photo references) are stored once, outside translations. Format numbers and dates with `Intl`.
- Visible language switcher that opens the same page in the other language. A small script may suggest a language, but must never force a redirect.
- Set `<html lang>` and `dir`, `hreflang` alternates (with `x-default`), and canonical URLs.
- English is the master text. Ukrainian is an adaptation, not a literal translation.
- The build should report missing translations. A language goes live only when its core chapters are complete.
- Use CSS logical properties (`margin-inline-start`, not `margin-left`) so right-to-left languages work later.
- Allow for text about a third longer than the English.

## Design

The look is not decided yet. Directions (b) and (c) are built on the homepage and `air` for comparison (December 2026): drafts have a B/C switch. When one is chosen, delete the other's stylesheet in `src/styles/designs/`, `DesignSwitch.astro` and `planned.ts`. Do not use a ready-made theme; the site must not look like a blog.

- Directions to compare: (a) premium illustrated book, led by typography, (b) bold Ukrainian avant-garde, (c) interactive scrolling story.
- Core blocks: chapter opener, full-screen photo with caption and credit, text section, "It's actually Ukrainian" card, country comparison, chapter navigation.
- Put colours, type, spacing and fonts in CSS custom properties so the look can change without rewriting components.
- Fonts are per-language variables using `:lang()`. Prefer one family covering Latin and Ukrainian Cyrillic; headline fonts may differ by language. Test with: «Ґанок, їжак, єдність, Київ». Self-host fonts, and check that licences allow web use.
- Use typefaces by Ukrainian designers. In use: Kyiv*Type (Dmytro Rastvortsev, free, files must stay unmodified) and Arsenal (Andrij Shevchenko, OFL). The owner rejected Fixel.
- With no exclusive photos, illustrations are drawn in code (`src/components/art`), to scale and from sourced figures.
- Never put text inside images.
- Mobile first. Meet WCAG 2.2 AA: contrast, keyboard use, alt text in every language, `prefers-reduced-motion`.

### Photos

- Use Astro's image tools for responsive AVIF/WebP. Do not commit huge originals. Host video elsewhere.
- Every photo needs an author, source and licence in its metadata. The build should fail if any is missing.
- Until real photos are chosen, use clearly labelled neutral placeholders.

### Sharing

Each page has its own title, description and social preview image in its language. Each fact card has its own shareable URL.

## First milestone

1. Set up Astro, TypeScript, formatting, linting and the GitHub Pages workflow.
2. Build localization with `en` and `uk`, including the switcher.
3. Define content schemas for chapters, fact cards, shared facts and photos.
4. Build the homepage and the `air` chapter in both languages, with placeholder photos and text marked as draft.
5. Show the three design directions on those two screens, then stop for a decision.

Do not build the other chapters until a design direction is chosen.

**Done when:** the build passes, both languages work on phone and desktop, links work both with and without a `base` path, and Lighthouse scores 90 or more in every category on both screens.

## Open decisions (ask the owner)

- Site name and domain. Candidates: `ukrainemadeit.com`, `meetukraine.com`. Keep the name in one config value.
- Design direction and fonts.
- Whether the repository later moves from the personal account to an NGO one. For now it is `uliana-alt/meet-ukraine`, private.
- Final chapter order and titles.
- Licences for the code and for the content.

## Working style

- Search in Ukrainian by default. Add English searches only for international matters, such as UN statistics.
- Propose a short plan before large changes, and make small commits.
- Ask before adding a dependency, and explain why it is needed.
- Ask before pushing, making the repository public or deploying for the first time.
- For each chapter, keep `../meet-ukraine-sources/<slug>.md` up to date for the owner: each claim with the exact passage behind it, a verification log (every check, the sources compared, the result), all links used or found useful, and the full source texts. That folder sits beside this repository, never inside it, because the articles are copyrighted.
- Update this file when a decision is made.
