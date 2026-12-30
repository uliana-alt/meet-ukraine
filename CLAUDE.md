# Ukraine website: project brief

A multilingual website, led by its writing, that introduces Ukraine to foreigners who know almost nothing about it.
This file is the source of truth. For the current state see `HANDOFF.md`, and for how the code works `README.md`. Items under "Open decisions" are not settled: ask, don't assume.

## Goal

**Show what is great in Ukraine, and how great Ukrainians are and can be** (owner, December 2026). Test every sentence against this. Wording must not make Ukraine small, even when a source does: the brothers founded a city, they did not “build a small town”.
The reader should fall in love with Ukraine and feel respect and admiration for it.
The site must build one coherent picture of the country, connected to what readers already know about other countries. It must not feel like a pile of unrelated facts.

Working concept: «Україна — країна мрії». Main visual symbol: the Mriya (An-225) aircraft.
The dream idea belongs only to this overall concept and to the Mriya aircraft. Chapters are about what people actually built.

## Editorial rules

- Present Ukraine as a successful country, never as a victim. That includes not framing it as a victim whose achievements others took credit for.
- Never frame chapters as "dreams". Ukrainians didn't dream, they made it real.
- Write about what Ukraine has. Do not bust myths: if a popular claim is not true, leave it out without mentioning it, and tell the true, wonderful thing instead (owner, December 2026).
- **Ukrainians are the ones who act.** When something changed for the better, say who in Ukraine did it, not that the world came round. The world did not “change its mind” about Kyiv: Ukrainians spoke up and were heard (owner, December 2026). Before calling something a leftover or an exception, check whether it is still so: the dish is chicken Kyiv now.
- **Compare with what readers already know, everywhere.** An age, size, depth, distance or date means little on its own. If a page says how old Kyiv is, it also says how old New York, Paris, Berlin and Moscow are. Compare like with like (first written mention with first written mention), give every compared figure its own source, weave the comparison into the sentence so that the next “she” or “it” still points to the right person, and let the numbers speak without mocking anyone (owner, December 2026).
- Never show or mention three ears of wheat: Ukrainians think of the Holodomor and the “law of three ears” (owner, December 2026). Check every symbol for what it means to a Ukrainian.
- Wherever a text tells about Mriya, it says that Mriya was unique, the only one in the world (owner, 30 December 2026).
- Mriya is “the aircraft that lifted the greatest load in history” and “the longest aeroplane in history”, not “the heaviest”: being heavy is no merit (owner, 28 December 2026).
- No downbeat topics such as Chornobyl. Mriya's destruction in 2022 gets one line, no more.
- No chapters on hospitality, food, sport or Eurovision. Sports champions can appear as fact cards.
- Chapters are concrete and focused. Do not group them into parts.
- **The text is the main attraction.** We have no exclusive photos, so the writing must be outstanding: real scenes, people and surprising details, a clear rhythm, and emphasis where it counts. Photos support it.
- The title at the top of a chapter's own page names Ukraine, for search engines: “Democracy in Ukraine” (`heading`). Tiles, menus and links keep the short title, “Democracy” (owner, 29 December 2026).
- Every page opens with an intro: two to five sentences under the title that say what it is about (`intro` in the text file, required). It is written for a foreigner who knows nothing about Ukraine: say plainly what Ukraine or this person gave the world, place names in the country (“Kyiv, the capital of Ukraine”), then invite the reader in with one or two vivid details. The `science` intro is the model (owner, 28 December 2026). The first paragraph is the first and perhaps the only thing the reader sees, so it must make sense and impress by itself: what this is and why it matters, not details from the page. An empty line inside `intro` starts a new paragraph.
- When a chapter mentions a Ukrainian app, or one with a Ukrainian founder, link to its website, App Store and Google Play pages (`apps` in `shared.yaml`, addresses in `src/content/apps.ts`).
- Write for a reader who knows nothing about the subject. Each part opens with the one thing worth remembering, says why it matters, and only then tells the story; names and details that do not serve that thing are left out (owner, 28 December 2026).
- Chapters are full stories, not captions. Sections may have no photo.
- `tests/words.test.ts` keeps out words the site never uses, such as Russian letters and old spellings. Add a word there when the owner rejects one.
- When people changed from Ukrainian to Russian, say that they were forced to. It was done with bans, punishment and pressure, not with rewards, so never write that they chose it for an easier life (owner, 30 December 2026).
- Ukrainian texts are gender-sensitive: the masculine never stands for everybody (owner, 30 December 2026). Name both, women first («інженерки та інженери»), or choose words that need no gender («команда», «люди», «в Україні», «усі» instead of «кожен»). Do not pile up pairs in one sentence. A masculine plural stays only for people known to be men, in exact quotations and in titles of sources. One exception by the owner: the title «Чому частина українців розмовляють російською в побуті». In English, write “they”, “people”, never “he” or “-man” for anyone.
- Never use Russian: not in content, UI, locales, placeholders or sample text.
- In Ukrainian, write «Совєцький Союз» and «совєцький», never «Радянський» (owner, 28 December 2026). Titles of sources and exact quotations stay as they are.
- Use Ukrainian-based spellings: Kyiv, Kharkiv, Lviv, Chornozem, Mriya. Do not show the Russian-based ones even as examples of what not to write. The only exception is the guide “Kyiv or Kiev?”, because people search for that question: it lists the right names beside the old ones, Chornobyl among them. The guide “Ukraine or the Ukraine?” likewise shows the form with the article (owner, December 2026). It is “borshch”, without a T at the end (owner, 30 December 2026). Keep established English forms of personal names (Sikorsky). The painter is Illia Ripyn («Ілля Ріпин»), and the familiar “Ilya Repin” stands beside it so that readers recognise him. Exception: use "Korolov", and mention the familiar spelling "Korolyov" once so readers recognise him.
- In English, call a Kyivan «князь» a “ruler”, not a “prince”: readers take a prince for a king’s son. Do not state “king” as a fact, because historians disagree (owner, 30 December 2026). The Ukrainian keeps «князь».
- Look for reputable sources, not just any source: official bodies, record keepers, museums, universities, encyclopedias, scholarly journals and established newspapers come before travel sites, lists and blogs. When only a weak one is found, tell the owner (owner, 30 December 2026).
- Every number, date, record and "first" or "largest" claim needs a source. Never invent facts, quotes or sources. Mark anything unverified `TODO: verify` and keep it out of the published build. Claude may confirm a fact that stands word for word in an official source, and keeps the passage; the owner is asked only about doubtful ones (owner, 30 December 2026).

## Chapters

| # | Slug | Content |
|---|---|---|
| 0 | `overview` | Ukraine in world context: area, population and so on, compared with other countries in a lively, interactive way. It is one short overview of the whole country for someone who knows nothing about it: a few central ideas, numbers, interactive maps, the age of the country and its cities. Not a string of separate stories (owner, December 2026) |
| 1 | `democracy` | Cossacks, Pylyp Orlyk's Constitution, Revolution on Granite, Orange Revolution, Revolution of Dignity |
| 2 | `land` | Working title «Чорнозем». Historical export records (e.g. sugar), breadbasket of Europe, Africa and the world |
| 3 | `science` | Mechnikov, Waksman, Puluj and others |
| 4 | `space` | Korolov, Kondratyuk and others; Ukrainian-made parts for the space industry |
| 5 | `air` | Sikorsky, Antonov, Mriya |
| 6 | `digital` | Digital nation |
| 7 | `art` | Petrykivka, Bilokur, Ripyn (with the question whether he was Russian or Ukrainian answered plainly, as the owner asked), Malevych (the same question) and the Verbivka embroideries, Sonia Delaunay, Archipenko, Narbut, Prymachenko. The Black Square is a card, not part of the chapter |
| 8 | `kyiv` | A walk downhill from the Golden Gate to the Dnipro: metro mosaics, Saint Sophia, the House with Chimaeras, tram and funicular, Mohyla Academy, Paton Bridge |
| 9 | `history` | Approved, not started. «Скільки років Україні?»: Kyivan Rus, Olha, Yaroslav and the daughter who became queen of France, up to today. The page itself must give a good, direct answer to the question near the top, and compare ages with cities and countries readers know |
| | UNESCO | Asked for on 30 December 2026, not started: a page on the places and traditions of Ukraine that are on UNESCO's lists |
| 10 | `engineering` | Begins with a president who was an engineer (Leonid Kuchma), then what was made here and is made now: software, inventions, international companies that work in Ukraine. The people (Sikorsky, Paton, Korolov, Amosov, Lebediev) and defence tech have separate pages, as cards that follow it (owner, 28 December 2026) |

The order above is provisional. Titles are working titles.

Between chapters: "It's actually Ukrainian" cards, each showing that something famous is Ukrainian. Shchedryk (Carol of the Bells) is one of these, not a chapter.

Homepage (rebuilt in December 2026): first a few sentences about the country beside a large map of Europe without a frame, then the chapters as tiles with their drawings, the famous things that are Ukrainian, the records and the short answers. A chapter’s `description` is its line there: one connected sentence that a newcomer understands before reading, never a list of riddles. The same goes for the line of a card: say who or what it is and one clear fact, preferably what they gave the world rather than only Ukraine, with no phrase that makes sense only after reading the page, and check what each “it” or “he” points to (owner, 30 December 2026). The homepage shows six cards: the first three (`home` 1–3) always, the other three different on every visit (owner, 30 December 2026). The page `cards` lists them all and is published once there are more than six.

Its block of records: everything where Ukraine is the first, the largest, the deepest or the best (asked for by the owner in December 2026). Each one needs a source and must still be true today.

Cards carry a tag at the top, such as “Ukrainian engineering”, and no second line like “It's actually Ukrainian” beside it (owner, 30 December 2026). A tag must be true of the story: a person who left as a child is “Born in Ukraine”.

Cards that answer “Was … Russian or Ukrainian?” about artists people search for (owner, 30 December 2026): `ilya-repin`, `kazimir-malevich`, `ivan-aivazovsky`, `arkhip-kuindzhi`, `vladimir-tatlin`, `alexandra-exter`, `zinaida-serebriakova`. Each says, in its own words, that Russia claimed Ukrainian heritage while it ruled Ukraine, as empires often do with their colonies. Never repeat sentences between these cards or from `art`: search engines drop copies.

Guides: short pages that answer what people type into search engines, such as “What is Ukraine known for?” (asked for by the owner in December 2026). They lead to the chapters.

The guide `ukraine-in-rankings` holds world rankings, each beside the places of countries readers know. `overview` only links to it, to stay short (owner, December 2026).

Extras: a map and a pronunciation glossary (audio later).

## Tech stack

- Astro, static output, TypeScript strict. Check the current Astro docs before choosing APIs; do not rely on memory.
- Domain: `meetukraine.com`, bought by the owner in December 2026. The site is called Meet Ukraine in every language; only the heading of the Ukrainian homepage is «Знайомтеся: це Україна» (owner, 30 December 2026). Both live in `site.config.ts`.
- Website statistics: Cloudflare Web Analytics (chosen by the owner in December 2026). It uses no cookies, so there is no banner, but the site has a privacy page. It stays beside Google Search Console, which only shows what people searched for on Google (owner, 30 December 2026). Never add a service that sets cookies or tracks people without asking.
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

## Publishing order

The basic pages are published first, then about one a week. Many finished pages will therefore stay hidden for a while (owner, 28 December 2026). The dates are still to be settled with the owner. They go in `src/content/schedule.ts`, separate from `status`: a page is published when its text is `ready` and its day has come. From 2 February 2027 the site is published by itself every Tuesday morning from the branch `live`, which holds only what the owner has approved. Work goes to `main`; move `live` forward (`git push origin main:live`) only when the owner approves (owner, 30 December 2026).

The first 17 pages (approved by the owner, 28 December 2026), published together with the homepage, privacy and pronunciation pages. The map is hidden for now (owner, 29 December 2026):

- Chapters: `overview`, `air`, `space`, `science`, `land`, `digital`, `democracy`, `art`, `kyiv`.
- Guides: `kyiv-or-kiev`, `ukraine-known-for`.
- Cards: `mriya`, `shchedryk`, `whatsapp`, `snapchat-masks`, `black-square`, `golda-meir`.

`ukrainian-inventions` and `engineering` come later, because they link to many cards that are hidden at first. The owner decided against moving `ukrainian-inventions` to the first group, though its text is done, and moved `ukraine-or-the-ukraine` to the second group.

## Localization

Launch languages: English (`en`, default) and Ukrainian (`uk`, not `ua`). Many more will follow, so adding a language must not require changing components.

- Every language has a URL prefix: `/en/...`, `/uk/...`. The root `/` sends visitors to `/en/`.
- One file per chapter per language, e.g. `src/content/chapters/air/en.md` and `uk.md`. Data shared by all languages goes in `shared.yaml` beside them.
- UI strings in one JSON file per language. No hard-coded UI text in components.
- Shared facts (numbers, dates, sources, photo references) are stored once, outside translations. Format numbers and dates with `Intl`.
- Visible language switcher that opens the same page in the other language. A small script may suggest a language, but must never force a redirect.
- Set `<html lang>` and `dir`, `hreflang` alternates (with `x-default`), and canonical URLs.
- Chapters are written in Ukrainian first. English is the last step: it is translated only when the owner has finished editing the Ukrainian (owner, December 2026). Until then the English file is a rough draft kept only so that the sections match. The English must read as if it had been written in English: easy, natural and high quality, never word for word. Both must state the same facts with the same caution.
- A correction the owner gives on one language is made in the other too, wherever it applies: facts, photos, layout, unclear or odd sentences (owner, 29 December 2026).
- When the English translates a Ukrainian phrase, name or quote, give the original in parentheses: `(<span lang="uk">«…»</span>)`. Do this only where the original really was Ukrainian.
- The build should report missing translations. A language goes live only when its core chapters are complete.
- Use CSS logical properties (`margin-inline-start`, not `margin-left`) so right-to-left languages work later.
- Allow for text about a third longer than the English.

## Design

The owner chose the interactive scrolling story, “the sky” (December 2026): one long sky that changes colour as the reader climbs, with drawings that respond to scrolling. It lives in `src/styles/sky.css` and `src/components/art`. Do not use a ready-made theme; the site must not look like a blog.

- Text stays readable without JavaScript and without motion.
- Core blocks: chapter opener, full-screen photo with caption and credit, text section, "It's actually Ukrainian" card, country comparison, chapter navigation.
- Put colours, type, spacing and fonts in CSS custom properties so the look can change without rewriting components.
- Fonts are per-language variables using `:lang()`. Prefer one family covering Latin and Ukrainian Cyrillic; headline fonts may differ by language. Test with: «Ґанок, їжак, єдність, Київ». Self-host fonts, and check that licences allow web use.
- The Art page looks like art: it opens with a long branch that runs past the edges of the screen, because there are many more artists; each blossom looks like one artist's work and leads to their section (`branch`), and each section takes on the world of its artist (`world` in `shared.yaml`). The drawings are our own, in the spirit of naive art; works under copyright, such as Prymachenko's, are never copied. Text stays on calm backgrounds, and drawings are made in code to stay light (owner, 30 December 2026).
- Use typefaces by Ukrainian designers. In use: Kyiv*Type (Dmytro Rastvortsev, free, files must stay unmodified) and Arsenal (Andrij Shevchenko, OFL). The owner rejected Fixel.
- With no exclusive photos, illustrations are drawn in code (`src/components/art`), to scale and from sourced figures.
- The first time a Ukrainian name or word appears on a page, its pronunciation follows in brackets. It comes from `src/content/pronunciation/`, never typed into the text. Leave a word out if its stress is in doubt, and list any stress not yet found in a source in `../meet-ukraine-sources/pronunciation.md`.
- Videos carry no privacy note of their own: the privacy page explains YouTube once for all of them (owner, 30 December 2026). They still load only after a click.
- Our own recordings of names are free for anyone to use anywhere, for any purpose, and the site says so where they are played or listed (owner, 30 December 2026). Licence: CC0 1.0. The person who reads them must agree to this before recording.
- Photos stand in the middle of the page, one under another, never two in a row (owner, 28 December 2026).
- Photos and drawings stand inside a section, after its heading and first paragraph, never before the heading (owner, 28 December 2026).
- No holes in the page: the space above a heading stays moderate, also after a photo or drawing. `npm run check:site` measures every page of the built site, and finds broken links, text that sticks out of a phone screen and accessibility mistakes. It also runs before every publication (owner, 29 and 30 December 2026).
- Text uses the width of the page, gaps are moderate, and titles do not shout. Tables are welcome for comparing figures (owner, December 2026).
- Every page to read ends with one large “Read next” banner with the drawing of the next page on the leading side and a button on the trailing side (`teaser` in `shared.yaml` picks a simpler drawing), and the order runs in a circle: guides, chapters, cards (`getReadingOrder`). At the foot of every page stand a dense field of wheat, Mriya and the first satellite (`Horizon.astro`). The aircraft and the satellite fly opposite ways, neither follows the other, and they only ever climb, never fly back down (owner, 30 December 2026).
- In the guide `ukraine-known-for`, each part ends with one link to a reputable outside source that proves or illustrates it; in “Records” each claim has its own link beside it. The link stands on a yellow arrow (`.proof`) (owner, 30 December 2026).
- A page shows up to five sources worth reading under “Find out more”, chosen for each language (`read`), and folds the rest (owner, December 2026).
- Links to other sites open in a new tab and carry a small arrow, so that a reader knows the link leads to the site itself, not to a page here about it (owner, 30 December 2026). `src/external-links.ts` adds both. Every one of them is `nofollow`, sources included, unless the owner says otherwise about a link (owner, 30 December 2026).
- Never put text inside images. The one exception is the social preview images, because each language has its own.
- Mobile first. Meet WCAG 2.2 AA: contrast, keyboard use, alt text in every language, `prefers-reduced-motion`.

### Photos

- The site stays small and fast: publish and keep nothing that no page uses (owner, 30 December 2026). `tests/unused.test.ts` finds leftovers, and `integrations/unused-images.ts` keeps full-size originals out of the built site.
- Use Astro's image tools for responsive AVIF/WebP. Do not commit huge originals. Host video elsewhere.
- Every photo needs an author, source and licence in its metadata. The build should fail if any is missing.
- Photos are optional. Where there is none, use a drawing or nothing, not a grey box.

### Sharing

Each page has its own title, description and social preview image in its language. Search titles name the people and things a reader would look for, and never claim more than the page does. Each fact card has its own shareable URL.

## First milestone (built)

1. Set up Astro, TypeScript, formatting, linting and the GitHub Pages workflow.
2. Build localization with `en` and `uk`, including the switcher.
3. Define content schemas for chapters, fact cards, shared facts and photos.
4. Build the homepage and the `air` chapter in both languages, with drawings and text marked as draft.
5. Design direction: done, see Design.

**Done when:** the build passes, both languages work on phone and desktop, links work both with and without a `base` path, and Lighthouse scores 90 or more in every category on both screens (SEO stays lower until the site may be indexed).

## Open decisions (ask the owner)

- Whether the repository later moves from the personal account to an NGO one. For now it is `uliana-alt/meet-ukraine`. The owner made it public on purpose on 25 December 2026 and will make it private later (said on 29 December 2026). Do not change its visibility yourself. While it is public, everything pushed can be read by anyone.
- Final chapter order and titles.
- A licence for the code. For the content the owner chose free use with a link to us (30 December 2026): the page `terms`, approved by the owner on 30 December 2026, including use for profit.

## Working style

- Search in Ukrainian by default. Add English for international matters and where it covers the topic better, and any other language that suits the topic. Never Russian.
- Propose a short plan before large changes, and make small commits.
- Ask before adding a dependency, and explain why it is needed.
- Finished, checked steps may be pushed to the private repository. Ask before making it public or deploying for the first time.
- For each chapter, keep `../meet-ukraine-sources/<slug>.md` up to date for the owner: each claim with the exact passage behind it, a verification log (every check, the sources compared, the result), all links used or found useful, and the full source texts. That folder sits beside this repository, never inside it, because the articles are copyrighted.
- Someone new must be able to pick the project up at once. Follow the conventions in `README.md`, and leave nothing important only in a chat.
- Update this file when a decision is made, and `HANDOFF.md` when the state or next step changes.
