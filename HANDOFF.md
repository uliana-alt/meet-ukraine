# Handoff

Start here if you are taking over the project. This page says where things stand and what is not obvious from the code. **Last updated: 26 December 2026.**

**Approved in Ukrainian by the owner (30 December 2026):** the guide `ukrainian-language` (“How the Ukrainian language survived”) and the short card `why-ukrainians-speak-russian`, which leads to it. The English has been polished to match and waits for the owner's reading (the English card is approved). Both are `ready` and come out on Tuesday 2 February 2027 (`schedule.ts`). Before that day `live` must be moved to `main`, with the owner's approval. What is still weakly sourced stands at the top of `../meet-ukraine-sources/language.md`. Tone set by the owner: not a list of wrongs, and no blame for people who speak Russian.

## Read in this order

| File                                     | What it answers                                              |
| ---------------------------------------- | ------------------------------------------------------------ |
| This page                                | Where are we, and what comes next?                           |
| [CLAUDE.md](CLAUDE.md)                   | What are we making, and by which rules? The source of truth  |
| [README.md](README.md)                   | How does the code work, and how do I add things?             |
| [RUNNING.md](RUNNING.md)                 | How do I run it, step by step, if I am not a developer?      |
| [SOURCES.md](SOURCES.md)                 | Which sources do we use, and which are suggested?            |
| [research/README.md](research/README.md) | What raw material is there for the chapters not yet written? |

If two files disagree, `CLAUDE.md` wins.

## Where things stand

| Part                                                             | State                                                                  |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Site, languages, checks                                          | Working, in English and Ukrainian                                      |
| Design                                                           | Chosen: “the sky”                                                      |
| `air` chapter                                                    | **Text done**, approved by the owner on 28 December 2026               |
| 13 more cards                                                    | Full drafts in both languages. Need the owner's edits and a fact check |
| `space` chapter                                                  | **Text done**, approved by the owner on 28 December 2026               |
| `science` chapter                                                | **Text done**, approved by the owner on 28 December 2026               |
| `land` chapter                                                   | **Text done**, approved by the owner on 28 December 2026               |
| `democracy` chapter                                              | **Text done**, approved by the owner on 28 December 2026               |
| `digital` chapter                                                | **Text done**, approved by the owner on 28 December 2026               |
| `overview` chapter                                               | **Text done**, approved by the owner on 27 December 2026               |
| `engineering` chapter                                            | Empty draft page. To be written later, when the owner says so          |
| Homepage records                                                 | 11 records, confirmed by the owner on 29 December 2026                 |
| `kyiv` chapter                                                   | **Text done**, approved by the owner on 28 December 2026               |
| `mriya` card                                                     | **Text done**, approved by the owner on 29 December 2026               |
| `shchedryk` card                                                 | **Text done**, approved by the owner on 29 December 2026               |
| `whatsapp`, `snapchat-masks`, `black-square`, `golda-meir` cards | **Text done**, approved by the owner on 29 December 2026               |
| `ukraine-known-for` guide                                        | **Text done**, approved by the owner on 29 December 2026               |
| `art` chapter                                                    | **Text done**, approved by the owner on 28 December 2026               |
| `kyiv-or-kiev` guide                                             | **Text done**, approved by the owner on 27 December 2026               |
| `ukrainian-inventions` guide                                     | **Text done**, approved by the owner on 28 December 2026               |
| 4 more guides                                                    | Answers to what people search for. Drafts in both languages            |
| Map of the stories                                               | Built, 25 places. Draft texts                                          |
| Pronunciations                                                   | On every English page, with a list at `/en/pronunciation/`. Draft      |
| Social preview images                                            | One for each page and language                                         |
| SEO                                                              | Built. Open to search engines since the launch                         |
| Website statistics                                               | Cloudflare counts by itself once the domain is proxied. Needs a check  |
| Public website                                                   | Launched on 30 December 2026 at https://meetukraine.com                |

**Що лишилося до публікації** (29 December 2026; how to publish is in `PUBLISHING.md`)

- [x] The owner approved the Ukrainian texts of all 17 pages (29 December 2026)
- [x] The owner approved the pronunciation page (29 December 2026)
- [x] The page `terms` (using our texts and drawings with a link to us): approved by the owner on 30 December 2026, `ready`, goes live with the next publication
- [x] The page `cards` with every card, and the lines on it: approved by the owner on 30 December 2026. It appears once more cards are published than the homepage shows
- [x] Every Ukrainian text was made gender-sensitive on 30 December 2026, approved ones included
- [x] The owner approved the new paragraph about videos in `privacy` (29 December 2026)
- [x] The map page is hidden for now, at the owner's request (29 December 2026). To bring it back, set `showMap: true` in `site.config.ts`
- [x] The owner confirmed the facts of the first 17 pages and of the homepage records on 29 December 2026. The facts of later pages are still `verified: false`
- [x] The 17 pages are translated into English, checked against the Ukrainian by a separate review, and corrected (29 December 2026)
- [ ] `cards/prozorro`, written on 30 December 2026 at the owner’s request: the owner has not read it yet. It is a draft and in no publishing group, so it stays hidden. Not yet found: a free photo, and the stress of Sokolovskyi for the pronunciation
- [ ] For now work only on pages that are already published, not on hidden drafts (owner, 30 December 2026). The owner reads the English texts. Approved so far: `overview`, `democracy`, `land`, `science` (29 December 2026), `space`, `air`, `digital`, `art`, `kyiv`, guides `ukraine-known-for` and `kyiv-or-kiev`, the homepage, cards `mriya`, `shchedryk`, `whatsapp`, `snapchat-masks`, `black-square` and `golda-meir`, and the Ukrainian homepage (30 December 2026). **Every published page is now approved**. The owner decided to publish the others as they are and polish them later
- [ ] Seven new cards “Was … Russian or Ukrainian?” are drafts (30 December 2026): the owner reads them, then they get `ready` and a date in `schedule.ts`
- [x] Copyright of the works by Archipenko, Bilokur and Prymachenko in `art`: on 29 December 2026 the owner decided to accept the risk and keep them. If a rights holder objects, take the work out at once
- [x] `kondratiuk-book`: the book names its publisher, the Ukrainian Engineers’ Society of America, New York, 1972, and no cover artist. The publisher is now credited
- [x] `kateryna-yushchenko`: the photographer is unknown. The person who uploaded this photo of 1950 to Wikimedia Commons called it their own work, so the licence is doubtful. On 29 December 2026 the owner decided to keep it. If a rights holder objects, take it out at once
- [x] Links to hidden pages become plain text by themselves, and publication dates live in `src/content/schedule.ts`, apart from `status` (29 December 2026). `npm run build:launch` shows the site as it will be on the first day: 17 pages in each language, no broken links
- [x] Figures that change, checked on 29 December 2026: online weddings updated to nine months of 2026; for Diia users (24 million) nothing newer was found; exports are for the 2025/26 season
- [ ] Check the same figures again in the week before the launch
- [x] The 17 texts are `ready`, and the build without drafts has no broken links (30 December 2026)
- [x] `meetukraine.com` is connected to GitHub Pages through Cloudflare, with HTTPS (checked on 29 December 2026). Nothing is deployed yet
- [x] The domain is verified in the GitHub account settings (29 December 2026). Its TXT record in Cloudflare must stay
- [x] The owner asked to publish the site, and it went out on 30 December 2026 by the calendar in Kyiv. The repository is public for now; before it becomes private, it needs GitHub Pro

The published site has the 17 pages of the first group, the homepage, the privacy page and, in English, the pronunciation page. A push does not change it: run **Deploy to GitHub Pages** to publish changes.

## Needed from the owner

Tick a line when it is done, and note the answer in `CLAUDE.md` if it is a decision.

**To publish the `air` chapter and the card**

- [x] `air`: the owner approved the Ukrainian text on 28 December 2026. Do not change it without asking
- [ ] Read the English `air` (`src/content/chapters/air/en.md`) after it is translated again: the Ukrainian has changed a lot
- [ ] Read the `shchedryk` card in both languages. It is now a full story with the words of the song. Its sources are in `../meet-ukraine-sources/guides.md`
- [ ] Check the facts of `air` with the one-page `../meet-ukraine-sources/air-checklist.md`. The passages are in `air.md` beside it. All 15 figures, including the card's first two, still say “Not checked yet”
- [ ] Decide on “Liudmyla” as Mriya's almost-name: it has only one source. Find a second one, or cut it
- [ ] Approve the Ukrainian wording of Sikorsky's quote about flowers, which is our translation

**To publish the `space` chapter**

- [x] `space`: the owner approved the Ukrainian text on 28 December 2026. Do not change it without asking
- [ ] Read the English `space` (`src/content/chapters/space/en.md`) after it is translated again: the Ukrainian has changed a lot
- [ ] Find who drew the rocket on the cover of Kondratiuk's book (`kondratiuk-book`) before publishing it
- [ ] Check the facts with `../meet-ukraine-sources/space.md`. Its first section lists what to check first. The page shows no separate figures any more, except the heights of the rockets in the drawing
- [ ] Approve the Ukrainian wording of two Kondratyuk quotes and one Houbolt quote, which are our translations
- [ ] Name the cosmonaut who welded in open space in 1984? Suggested: no, because she is now a Russian politician

**To publish the `science` chapter**

- [x] `science`: the owner approved the Ukrainian text on 28 December 2026. Do not change it without asking
- [ ] Read the English `science` (`src/content/chapters/science/en.md`) after it is translated again: the Ukrainian has changed a lot
- [ ] Check the facts with `../meet-ukraine-sources/science.md`. Its first section lists what to check first. The page shows no separate figures any more
- [ ] Approve the Ukrainian wording of the Mechnikov and Waksman quotes, which are our translations
- [ ] Ask a specialist about the part on Ivan Puluj

**To publish the `land` chapter**

- [x] `land`: the owner approved the Ukrainian text on 28 December 2026. Do not change it without asking
- [ ] Read the English `land` (`src/content/chapters/land/en.md`) after it is translated again: the Ukrainian has changed a lot
- [ ] Check the facts with `../meet-ukraine-sources/land.md`. Its first section lists what to check first. The page shows no separate figures any more
- [ ] Approve the English wording of two lines from Shevchenko's poem, which is our translation
- [ ] Check the export figures again before publishing: the sunflower oil forecast changes every month

**To publish the `democracy` chapter**

- [x] `democracy`: the owner approved the Ukrainian text on 28 December 2026. Do not change it without asking
- [ ] Read the English `democracy` (`src/content/chapters/democracy/en.md`) and correct what sounds wrong or flat
- [ ] Write to Suspilne (ua.info@suspilne.media) and ask for written permission to use the frame of the 1990 rally (`src/content/photos/granite-square`, film https://mediateka.suspilne.media/uk/media/9899). It is on the page now as a quotation with a direct link, which point 4 of their terms allows, though points 2 and 7 forbid other use. Remove it if they object
- [ ] Write to Ukrinform and ask for permission to use one or two of its photos of October 1990 (https://www.ukrinform.ua/rubric-society/2316357-revolucia-na-graniti-arhivni-foto.html)
- [ ] Check the facts with `../meet-ukraine-sources/democracy.md`. Its first section lists what to check first. The owner confirmed all 6 figures on 28 December 2026
- [ ] Find a stronger source for 1994: that no sitting president in the CIS had lost an election before
- [ ] Approve the English wording of Orlyk's line about not taking offence, which is our translation
- [ ] Is it right to name living politicians in the last part (Poroshenko, Zelenskyy)? Suggested: yes, because it shows power changing hands peacefully

**To publish the `digital` chapter**

- [x] `digital`: the owner approved the Ukrainian text on 28 December 2026. Do not change it without asking
- [ ] Read the English `digital` (`src/content/chapters/digital/en.md`) after it is translated again: the Ukrainian has changed a lot
- [ ] Find who took the photo of Kateryna Yushchenko (`kateryna-yushchenko`) before publishing it
- [ ] Check the facts with `../meet-ukraine-sources/digital.md`. Its first section lists what to check first
- [ ] Approve the Ukrainian wording of Liam Maxwell's two quotes, which are our translations
- [ ] Is the part about February 2022 right for the site? It tells how the state's data was carried out in three suitcases. Suggested: keep it, because it shows Ukraine prepared and in control
- [ ] Update the figures before publishing: Diia users, the UN ranking, online weddings

**Pages to open by hand**

- [ ] Compare the Forbes article about Jan Koum with the opening of `digital`: section 1 of `../meet-ukraine-sources/OPEN-BY-HAND.md`. The rest of that list is less urgent

**To publish the `overview` chapter**

- [x] `overview`: the owner approved the Ukrainian text on 27 December 2026. Do not change it without asking
- [ ] Read the English `overview` (`src/content/chapters/overview/en.md`) and correct what sounds wrong or flat
- [ ] Check the facts with `../meet-ukraine-sources/overview.md`. Its first section lists what to check first

**To publish the `kyiv` chapter**

- [x] The owner approved the Ukrainian text of `kyiv` on 28 December 2026. Do not change it without asking
- [ ] Check the facts with `../meet-ukraine-sources/kyiv.md`. Its first section lists what to check first

**To publish the 13 new cards**

- [ ] Read them in both languages (`src/content/cards/`) and correct what sounds wrong or flat, above all the Ukrainian. Each can be published on its own
- [ ] Check the facts with `../meet-ukraine-sources/cards.md`. Its first section lists what to check first. All 13 figures still say “Not checked yet”
- [ ] `snapchat-masks`: how should we describe Viktor Shaburov? Forbes Ukraine calls him a Russian entrepreneur, Kyiv Post an entrepreneur from Odesa. The card says only “an entrepreneur”
- [ ] Approve the Ukrainian wording of the translated quotes in `whatsapp`, `fiddler-on-the-roof`, `big-bang`, `apocalypse-now`, `snapchat-masks` and `horowitz-piano`

**To publish the `art` chapter**

- [x] Copyright: the owner accepted the risk on 29 December 2026. Archipenko died in 1964, Delaunay in 1979, Bilokur in 1961 and Prymachenko in 1997, so their works are protected in Ukraine and Europe. At the owner's request the page shows two early Archipenko sculptures from books of 1920 and 1921, which are free in the United States only: ask the Archipenko Foundation (archipenko.org) for permission. Prymachenko is shown on postage stamps and a street wall; a letter to her family would allow the paintings themselves. The Matra painted by Delaunay is only linked: its photo is free, her design is not. Exter (died 1949) is free
- [x] The owner approved the Ukrainian `art` on 28 December 2026. Do not change it without asking. The English is an old draft and must be translated anew
- [ ] Check the facts with `../meet-ukraine-sources/art.md`. Its first section lists what to check first
- [ ] Approve the Ukrainian wording of the Douglas, Archipenko, Hamilton and Delaunay quotes, which are our translations

**To publish the four guides**

- [ ] Read them in both languages (`src/content/guides/`): what Ukraine is known for, inventions, Ukraine for kids
- [x] `ukrainian-inventions`: the owner approved the Ukrainian page, with its room, on 28 December 2026. Do not change it without asking. The pages of the separate inventions are not reviewed yet
- [x] `kyiv-or-kiev`: the owner approved the text on 27 December 2026. Do not change it without asking
- [x] `kyiv-or-kiev`: the owner confirmed the fact `kyiv-ap-style` on 27 December 2026
- [ ] `kyiv-or-kiev`: set both texts to `ready` together with the `kyiv` chapter and the pronunciation list, which it links to
- [ ] Check the facts with `../meet-ukraine-sources/guides.md`. A guide also needs the facts of the chapters it draws on, so guides come after those chapters.

**Homepage records**

- [ ] Look at the rebuilt homepage (28 December 2026), Ukrainian first. The empty `engineering` chapter is not on the homepage: a chapter appears there once it has an `art`
- [ ] Read the guide `ukraine-or-the-ukraine` (28 December 2026)
- [x] Checked by the owner on 29 December 2026: the 11 records on the homepage (`src/content/records/`). None is published until its fact is marked as verified. Sunflower oil is given with its years, 2005/06 to 2024/25, because Ukraine lost first place in 2025/26. Left out on purpose: the An-2 as the most-built biplane (doubtful)

**Map and pronunciations**

- [ ] Read the map's sentences (`src/content/places/`) and the pronunciation list (`src/content/pronunciation/en.yaml`), then set them to `ready`
- [ ] Say where the stress falls in these names. They have no pronunciation yet: Садгора, Світлана Кісілова (check the spelling), Мілостян, Шабуров, Монастиршин
- [ ] Confirm the stresses listed as not found in a source in `../meet-ukraine-sources/pronunciation.md`

**Decisions**

- [ ] Which cards come after these? Choose from `research/card-ideas.md`
- [ ] Which separate website, if any? Suggestions are in `research/site-ideas.md`. The `topic-website` skill (private repository `uliana-alt/topic-website`) makes a new site of this kind

- [x] Domain: `meetukraine.com`
- [x] Website statistics: Cloudflare Web Analytics
- [x] Contact for readers: `hello@meetukraine.com`
- [x] Email forwarding for `hello@meetukraine.com` set up in Cloudflare. The mail records were checked on 26 December 2026
- [x] Privacy page approved on 26 December 2026. It calls the site a volunteer project and names nobody. EU rules ask for the name of whoever is responsible, so add an organisation if one takes the site over
- [ ] Final chapter order and titles
- [ ] Licences for the code and for the content
- [ ] Oleksandr Smakula in the `science` chapter? He is left out for now, because sources say he worked for the Nazi regime
- [ ] Is the population figure in `overview` right for you? It uses the UN estimate for 2026, 39.7 million, and says so
- [ ] When the repository becomes public, should `research/` stay? Suggested: remove it, including from the history

**To go live**

- The owner made the repository public on purpose on 25 December 2026 and will make it private later. GitHub Pages needs it to be public, or a paid plan
- [ ] Connect `meetukraine.com` to GitHub Pages at the domain registrar and in the repository settings
- [x] Google Search Console: site added and sitemap sent, 29 December 2026. It said “Couldn’t fetch” at first, which is usual for a new site; look again in about a week
- [ ] Bing Webmaster Tools: add the site and send the sitemap
- [ ] Sound for names (the owner asked, 30 December 2026): a native speaker reads `../meet-ukraine-sources/recording-list.md`, then the files are cut and a play button is added beside each pronunciation. The recordings are published under CC0 1.0, free for any use: write this in the files’ own metadata, on the pronunciation page with a link to the licence, and in the README. Get the reader’s agreement first. No Russian recordings: the one for Korolov in English Wikipedia is Russian
- [ ] Approve the first deployment
- [ ] Read the launch plan (`../meet-ukraine-launch/launch-plan.md`) and choose a launch date. Suggested: a quiet opening in April 2027 and a public launch on 20 May

**Always**

- [ ] Keep a backup of `../meet-ukraine-sources/` and `../meet-ukraine-launch/`. They exist only on the owner's computer

## Next steps

**Comparisons with what readers know are on every page that needs one** (27 December 2026). The evidence is in `../meet-ukraine-sources/additions/comparisons.md`. The Ukrainian texts have been reread for sentences that do not connect, and the same places were changed in English. The owner is now reviewing the pages. The opener of `overview` was redesigned (map beside the title). It was then rewritten in Ukrainian as one short overview of the whole country (map of Europe, table, the breadbasket, map of five cities, a map of Rus, a timeline of city ages, what Ukrainians can do). The English follows only when the owner has approved the Ukrainian: the English text there now is a first draft with the same sections. Still to do: reread the English texts in full. **Rankings:** the owner sent Ukraine's places in the Global Innovation Index and asked for a page of their own: the guide `ukraine-in-rankings`, a draft in both languages. The checked table is in `../meet-ukraine-sources/additions/rankings-gii-2026.md`. The index is new every year, so the page needs updating each autumn. **The owner will have the `land` (Chornozem) chapter rewritten** (27 December 2026): export figures already checked for it are at the end of `../meet-ukraine-sources/additions/chapters-overview.md`.

**Asked for by the owner on 28 December 2026.** Ukrainian only for now.

- [x] A page for each invention: cards with `guide: ukrainian-inventions`
- [x] `space`: add the Pivdenne design office in Dnipro, over 1,100 spacecraft launched and over 400 of its own satellites (the owner's figures, check them)
- [x] `air`: the flight academy in Kropyvnytskyi, where foreigners still come to learn
- [x] `engineering`: begin with a president who was an engineer (Leonid Kuchma), the strength of Ukrainian engineering then and now, software, other inventions, and international companies that make things in Ukraine
- [x] Separate pages: Ihor Sikorsky, Yevhen Paton, Serhii Korolov, Mykola Amosov, Serhii Lebediev and the MESM computer
- [x] A page about Mriya: card `mriya`, after `air`
- [x] A separate page on defence tech: sea drones (Magura V5, Sea Baby), long-range and FPV drones, ground robots, DELTA and machine vision, electronic warfare, Brave1

All of these are first drafts for the owner to read, with sources in `../meet-ukraine-sources/engineering.md`. `engineering` has no `art` in `shared.yaml` yet, so it is not on the homepage. The five people and defence tech are cards with `after: engineering` and `kind: person` or `story`. Specific drones, ground robots and electronic warfare from the owner's list still need checking.

**Publishing in stages, asked for by the owner on 28 December 2026: basic pages first, then about one a week.** What exists: a page with `status: draft` is left out of the public build. What is missing:

- [x] The owner's list of basic pages: 17 pages, in `CLAUDE.md` under “Publishing order”
- [x] A publication date, separate from `status`, so that a finished page waits for its day: `src/content/schedule.ts`
- [ ] Links in texts to a page that is still hidden must become plain words, and tiles and table rows must work without them
- [x] A weekly automatic publication: every Tuesday from 2 February 2027, from the branch `live` (approved by the owner on 30 December 2026). Look at the first run on that day. Suggested first pages, still to be read by the owner: `kazimir-malevich`, `ukraine-or-the-ukraine`, `big-bang`, `ilya-repin`, `kharkiv-wheat`
- [ ] A public repository would show hidden pages to anyone who looks there, so the owner needs to choose: accept this, or a paid plan with a private repository

**Seven new pages, approved by the owner on 27 December 2026, but not to be started yet.** The order is: the review of every page (myth-busting out, new facts in), then the owner's own review of the pages, then the new pages, so that all the writing rules are settled first. The pages: the Ukrainian language, Christmas, symbols, how old Ukraine is, famous people born in Ukraine, names, folklore. “How old is Ukraine?” is a full chapter (`history`), which answers the question directly near the top; the others are guides unless the owner says otherwise. The evidence and the dates are in `../meet-ukraine-launch/search-plan.md`.

1. The owner's list above.
2. At launch: connect the domain to GitHub Pages with the Cloudflare proxy off, wait for GitHub's certificate, then turn the proxy on with SSL set to Full. Check that visits are counted once, that visitors from the EU are not excluded (Web Analytics, Manage site).
3. Recordings for the pronunciation list, which need a Ukrainian speaker.
4. Idea for later (owner, 30 December 2026): Kahoot trivia quizzes about Ukraine, made from the facts on the pages. Before building, check whether an embedded quiz sets cookies: if it does, link to the quiz on Kahoot instead, because the site uses no cookies.

Before launch: set `indexable` to `true` in `site.config.ts`, and get the owner's approval to deploy.

## Things that live outside this repository

- **Source documents**, in a folder beside this one: `../meet-ukraine-sources/<slug>.md`. For each chapter: every claim with the passage behind it, a verification log, all links and the full source texts. They hold copyrighted articles, so they must never be committed. **Git does not carry them: ask the owner for the folder.**
- **Launch plan**, in `../meet-ukraine-launch/`: a calendar, 20 posts, draft letters and search topics. Nothing in it has been posted or sent. A post may go out only when its page is `ready`.
- **GitHub:** `uliana-alt/meet-ukraine`, public for now (see CLAUDE.md).

## Decisions and their reasons

- **Text leads, photos are optional.** We have no exclusive photos, so drawings are made in code and the writing carries the site.
- **Two designs were built and compared.** The other one, a Ukrainian avant-garde poster style, is in commit `4a9af4f`.
- **Only typefaces by Ukrainian designers.** The owner rejected Fixel. Kyiv\*Type may not be modified, so do not subset or convert its files.
- **Facts are kept apart from the text**, each with its source, so one correction updates every language. Each one must be confirmed before it can be published: Claude may confirm what stands word for word in an official source, and the owner decides the doubtful ones (30 December 2026).
- **Two sources, two stories:** where sources disagree, the text avoids the detail or uses the cautious version. The verification log says which.

## Easy to get wrong

- The sources of a page include those of its `facts`. When you take a figure off a page, move its sources to the `sources` of the page if the text still rests on them.
- A chapter needs exactly one `## Heading` for each entry under `sections` in its `shared.yaml`, in every language. Otherwise the build stops.
- All pages share one left edge. Text goes in a `.wrap`; a block whose background fills the screen uses `padding-inline: var(--bar)`. The widths are defined once, at the top of `src/styles/sky.css` (`--edge`, `--page`, `--text`, `--bar`). Never give a block with text its own width and centre it: that is how the edges drifted apart before 28 December 2026. Only photos and drawings are centred.
- The colours of the sky are set by a section's position in the chapter (`.part:nth-of-type` in `src/styles/sky.css`). The default was chosen for `air`. `space`, `science`, `land`, `democracy` and `digital` have their own sets, such as `[data-chapter='space']`; do the same for other chapters.
- In the `rockets` drawing the golden parts are the ones made in Dnipro. Heights come from facts, outlines from `src/components/art/rockets.ts`.
- Kondratyuk did not give NASA its route to the Moon, although many websites say so. `space.md` in the source documents explains why the text is worded as it is.
- Ivan Puluj did not discover X-rays before Röntgen, although many websites say so. He had the lamp, but did not know what it emitted. `science.md` in the source documents explains the wording.
- Ukraine does not have a quarter of the world's chornozem, although our own notes and many websites say so. It has 6 to 9 percent. It was also no longer first in sunflower oil exports in 2025/26. `land.md` in the source documents explains both.
- Pylyp Orlyk's treaty of 1710 is not called “the world's first constitution”, although many websites do so. It also gave only one faith the right to live in the country, and the text says so. `democracy.md` in the source documents explains the wording.
- The three long marks in the `year` drawing are Christmas, Easter and the Intercession of 1710, by the calendar then in use.
- Kateryna Yushchenko is called the author of “one of the first” programming languages, not of the first one, although many websites say so. `digital.md` in the source documents explains why.
- Diia is not the base of an Estonian state app today: Estonia tested one built on it and then stopped.
- The first kidney transplant was in Kherson or in Kharkiv. Sources disagree, and the owner decided to name both cities.
- The wingspans in the `scale` drawing come from facts, but the outlines are in `src/components/art/planes.ts`. Change both.
- On the homepage the first chapter, `overview`, has no tile: the button beside the map leads to it. In chapters, the large card block appears after the chapter named in `after`, two at most.
- After a change to a content schema, start the local site once with `npx astro dev --force`. Otherwise pages can fail on old cached content.
- Picasso's praise of Prymachenko is told in `art` as one painter's story, not as a fact, and her “gold medal” of 1937 is left out, although many websites state both. `art.md` in the source documents explains why.
- Lighthouse gives about 66 for SEO because the site is hidden from search engines on purpose. All other scores should be 90 or more.
- Building into a folder on another disk (`--outDir`) fails with `EXDEV`. Use the normal `dist/`.
- Some sources block automatic reading. The source document lists them, to be opened by hand.

## Keep this page true

Update it whenever a chapter, a decision or the next step changes. Rules belong in `CLAUDE.md`, and how-to in `README.md`. This page is only for the current state and the reasons.
