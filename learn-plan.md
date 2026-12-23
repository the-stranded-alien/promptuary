# Learn plan: one common ground for three courses

Covers **Learn** (`learn/`), **AI** (`ai/`) and **AI Frameworks** (`ai-frame/`). All three are courses, and all three are amber.
Written 2026-12-23 from the source, `audit.mjs`, `family-check.mjs` on the live sites, and screenshots. Revised the same day with your decisions. Status: **all ten phases are done.**

**Where to pick up (2026-12-24)**

- Done: all ten phases, on 2026-12-24. Versions: Learn 0.9, AI 0.9, AI Frameworks 0.13.
- Nothing is left in this plan. How to work on the courses from here: the `promptuary-learn` skill. Next recheck: March 2027.

**In one paragraph:** the three courses are close relatives that already drift apart. The plan first protects what readers have saved, then puts the shared parts in one place. After that it gives all three a calm look made for long reading, with today's bold look as a choice in Settings, and the same Settings, data, reading tools, search and practice. Each course keeps what makes it special. No new app is started.

**Research is not part of this plan.** It belongs with the Blog and the Newsletter, and gets its own plan with them. We don't change it here. We only copy good parts from it, because its Settings, reading tools and backup are further along.

---

## 1. Where the three were before phase 1

| | Learn | AI | AI Frameworks |
|---|---|---|---|
| Version | 0.1.1 | 0.1.1 | 0.5.1 |
| Content | 247 lessons, 10 paths | 198 lessons, 7 paths | 60 pages, guides and a story |
| Built with | plain modules, Markdown build | the same, copied | plain modules, lessons in HTML, no build |
| Colour | amber | **violet** | amber |
| Look | bold: thick ink lines, flat fills, hard shadows | the same | the same |
| Header (standard: 56px + 1px line) | 59px | 59px | 59px |
| `family-check` on the live site | 1 to fix | 1 to fix | 2 to fix |

### Features side by side

| Feature | Learn | AI | AI Frameworks |
|---|---|---|---|
| Settings: Appearance, Reading, Storage, Versions, About | yes | yes | yes |
| Settings: Accessibility, Features, App | no | no | no |
| Choice of look, Sepia theme | no | no | no |
| Text font, code font, size, line spacing | yes | yes | yes |
| Column width, justified text | no | no | no |
| Reduce motion and transparency switches | no, follows the device | same | same |
| Progress | done or not | done or not | done or not |
| Save for later, history | no | no | no |
| Restore shows what is in the file, with Undo | no | no | no |
| Restore brings settings back | no, though they are in the file | same | same |
| Listen | yes, no choice of voice or speed | same | **no** |
| Summarise and translate on the device, Share button | no | no | no |
| ⌘K | lessons only | lessons only | lessons only |
| Help that can be searched, What's new card | no | no | no |
| Works offline | yes, and "Keep all lessons" | same | **no** |
| Install from Settings | no | no | no |
| An address for each lesson | no, `#lesson` only | no | no |
| Drawings to step through, charts with sliders, quick checks | yes | yes | yes |
| Practice quiz | 249 questions | 201 questions | **no** |
| Flash cards | 160 words | 227 words | no, but has a glossary |
| Levels and "Read first" | yes | yes | **no** |
| Unit tests and lint in CI | no | no | Python tests, not in CI |

### What stands out

1. **One engine, three copies.** `practice.js`, `diagram.js` and `charts.js` are the same in Learn and AI. `app.js`, `shell.js`, `saved.js` and `style.css` differ by a few lines. AI Frameworks has moved further away: about 170 changed lines in `app.js` and 210 in `style.css`.
2. **The look is tiring for long reading.** The whole page is tinted and dotted, cards are filled with strong colour, and thick lines and hard shadows compete with the text.
3. **The lessons are almost invisible to search engines and link previews.** Over 500 pages share three addresses, because everything after `#` is ignored.
4. **Damaged progress can be lost.** If the saved list can't be read, a course treats it as empty, and the next finished lesson overwrites it.
5. **The three hardly know about each other.** There are only a few links to AI Frameworks, and all go to its front page.
6. **AI Frameworks is fragile to build.** It has no `package.json`, and takes its chart library from `../facet/node_modules`.

---

## 2. The common ground

What a reader finds in the same place, with the same name, in all three:

- **Colour:** amber, used for actions, the current place and small marks. Never as a large area behind text.
- **Look:** Calm by default, Bold as a choice.
- **Shell:** 56px header, lock-up, search in the middle, theme, Settings, Help. Lesson list on the left, a drawer on phones.
- **Settings, in this order:** Appearance · Accessibility · Reading · Features · Storage · App · Versions · About.
- **Reader bar on every lesson:** Save · Listen · Summarise · Translate · Share · Reading settings.
- **Lesson page:** a line of facts (module, level, minutes, date checked), Read first, On this page, sources, Previous and Next.
- **Library page:** Continue, Saved, Done.
- **Practice:** quick checks, a quiz, flash cards that come back.
- **⌘K** for lessons, actions and Settings. The same shortcuts: `⌘K` `/` `,` `?` `[` `]`.
- **Offline, installable, an address for each lesson.**

### The two looks

| | **Calm** (default) | **Bold** (a choice in Appearance) |
|---|---|---|
| For | hours of reading | those who like today's look |
| Page | plain, soft neutral, no dots | tinted, with dots |
| Lines and shadows | 1px lines, soft or no shadows | 2 to 3px ink lines, hard shadows |
| Cards | plain surface, a small colour mark for the module | filled with the module's colour |
| Headings | strong but smaller | large and heavy |
| Works with | System, Light, Dark, Sepia, High contrast | the same |

Both use the same layout, words and parts: only the finish changes.

### What stays different on purpose

| Course | Keeps |
|---|---|
| Learn | ten paths, design problems, examples in several languages |
| AI | formulas, data and model charts |
| AI Frameworks | Connect and the live offices, Team Builder, the story, framework versions, a colour for each framework in drawings and marks |

---

## 3. Decisions

### Settled by you, 2026-12-23

| # | Decision |
|---|---|
| **L1** | The plan covers Learn, AI and AI Frameworks. Research goes with the Blog and the Newsletter |
| **L2** | The default look is easy on the eyes. The look can be changed in Appearance |
| **L3** | All three are amber. AI changes from violet |
| **L4** | Three separate addresses, as now. So each course keeps its own progress, and there is no combined view |

L2 and L3 change **D10** in `PLAN.md` (the look of AI and Learn waits for a review of everything) for these three.

### Still open

| # | Decision | Recommendation | Why | Needed by |
|---|---|---|---|---|
| **L5** | How to share code between three repos | A folder `learn-kit/` in the root repo. A script copies it into each course and reports drift, as `sync-brand.sh` does | The courses still build and deploy alone. No package to publish | Phase 2 |
| **L6** | What today's readers see after the change | Calm, with a What's new card that has a "Use the bold look" button | Calm is the better default for everyone, and going back takes one press | Phase 3 |

---

## 4. The ten phases

Sizes compare the phases with each other: **S**, **M**, **L**. Every phase leaves all three courses working and ends with one release for each course it changed.

### Phase 1: Safety net (M)

*Nothing a reader has saved can be lost by what follows.*

- [x] List every saved name, and write tests with real data from today's versions: `learn-*`, `ai-*`, `ai-frameworks-*`, `chapters-read`, `backend-address`.
- [x] Put an unreadable progress list aside before writing, and tell the reader when saving fails.
- [x] Unit tests for `saved.js`, search and the build. Lint in CI. A version in `package.json` that matches the app.
- [x] AI Frameworks: its own `package.json` with pinned libraries, no more borrowing from `../facet`. Python tests that don't need Temporal run in CI.
- [x] Teach `audit.mjs` to read the courses' folders. Today it looks in the wrong place for the logo, CNAME and Settings, and reports faults that aren't there.

**Done when:** today's saved data and backups open in a test for each course, and a broken test stops a deploy.

### Phase 2: One kit (L)

*Fix something once, and all three have it.*

- [x] Create `learn-kit/` (L5): `shell`, `saved`, `settings`, `search`, `reader`, `practice`, `diagram`, `charts`, `kit.css`, the build and the Chrome checks.
- [x] Everything a course decides goes in one small file, `config.js`: name, storage names, sections, Help topics, extra parts.
- [x] Learn and AI first (nearly identical), then AI Frameworks with its own parts as add-ons.
- [x] `scripts/sync-learn-kit.sh` reports drift and copies with `--write`.
- [x] AI Frameworks gets a small build for its lesson list, search index and pages. Its lessons stay in HTML.

**Done when:** the sync check finds no differences, and before-and-after screenshots of each course are the same.

### Phase 3: Calm by default, amber everywhere (L)

*You can read for an hour without tiring, and the three are clearly one set.*

- [x] **Design first:** one lesson, one first page and Settings in Calm, light and dark. You approve them before anything is built.
- [x] Build Calm as the default in `kit.css`. Today's look becomes Bold, `data-look="bold"`. The choice is set before the first paint, so nothing flashes.
- [x] Reading column of 65 to 75 letters, generous line height, softened black and white, quiet code blocks.
- [x] Drawings and charts in both looks.
- [x] Header at 56px plus a 1px line, in both looks.
- [x] **AI turns amber:** colour setting, icons, the "Start here" module, share picture, and the logo from `brand/logos/build.mjs`. The spark stays, on amber, and must not be mistaken for the other two at 16px.
- [x] Root changes that go with it: `BRAND.md`, `tokens.json`, the logo table in `look.md`, the exceptions in `apps.md`, and AI's panel, page and menu entry on the hub.
- [x] Buttons for on-device AI features stay violet. That is the family's rule, whatever the app's colour.

**Done when:** `family-check` passes on all three, no accessibility violations in either look with any theme, and you have approved screenshots at 1280 and 390.

### Phase 4: One Settings (M)

*Every setting is in the same place and works the same way.*

| Section | Holds, in all three |
|---|---|
| Appearance | **Look: Calm or Bold**, with a small preview of each. Theme: System, Light, Dark, Sepia |
| Accessibility | High contrast, reduce motion (System, On, Off). No “reduce transparency”: nothing in the courses is see-through |
| Reading | Text font, code font, size, spacing, column width, justify, a live preview |
| Features | Voice and speed. Hide AI features and translate into come with phase 7, where those features come |
| Storage | Space used, keep my progress, offline copy, back up, restore, delete, reset settings |
| App | Install, or how to in this browser |
| Versions, About | As in the family standard |

- [x] The Look choice ships with phase 3. The rest of the sections come here. A setting appears only when its feature works.
- [x] Old choices carry over: each course reads its old names and keeps them.
- [x] Add the Accessibility section to the standard in `look.md`.

**Done when:** one test script runs through Settings in all three, and no page flashes the wrong look or theme.

### Phase 5: One library (M)

*Progress, saved lessons and backup behave the same.*

- [x] One model: done, saved, history (with % read) and settings. The list of finished lessons stays where it always was, and saved lessons and history get a name of their own. Nothing had to be moved. Cards come with phase 9.
- [x] A **Library** page: Continue, Saved, Done.
- [x] A lesson can be marked done, or not done, by hand. Today it only happens by pressing Next.
- [x] Backup format 2, still reading format 1: shows what is inside, adds without deleting, brings settings back, offers Undo.
- [x] Changes show in other open tabs.

**Done when:** back up, empty the browser, restore gives the same data in all three, also from a backup made today.

### Phase 6: An address for each lesson, offline and install (L)

*Every lesson can be found, shared and kept.*

- [x] The build writes a real page for each lesson, such as `learn.promptuary.in/raft/`, with its own title, description, share data and `LearningResource` markup.
- [x] Old links such as `#raft/how-it-works` still open the right place.
- [x] Full sitemaps, a helpful 404 page, readable without JavaScript.
- [x] AI Frameworks still works from a subfolder, and Connect still works.
- [x] Offline copy for AI Frameworks. The same rule everywhere: what you opened or saved is kept, and "Keep all lessons" says how large it is.
- [x] Keep the last build's files for one release, so an open tab doesn't break after a deploy.

**Done when:** every old link in a test list works, every lesson opens offline after "Keep all lessons", and each one is in a sitemap.

### Phase 7: One reader (M)

*The best reading tools, on every lesson.*

- [x] The reader bar, modelled on Research's. Listen with voice, speed and pause, new in AI Frameworks.
- [x] Summarise and Translate on the device, only where the browser can. Code and formulas are never translated.
- [x] The same line of facts, and a thin bar that shows how far you have read.
- [x] Levels and "Read first" for AI Frameworks.
- [x] A "Report a mistake" link and visible corrections on every lesson.
- [x] Print: one clean style, always Calm.

**Done when:** every tool works by keyboard and at 320px, and every lesson is complete without AI.

### Phase 8: Finding your way (M)

*A new reader knows where to begin, and a returning one carries on at once.*

- [x] ⌘K finds lessons, actions and Settings sections, with recent lessons when empty. Matches are marked.
- [x] Help that can be searched, with answers that open the feature. What's new, once after an update.
- [x] The same shape for each first page: what this is, Start or Continue, paths, modules.
- [x] Paths for AI Frameworks, such as "Only Pydantic AI" or "Reliable agents". Paths show how far you are.
- [x] Filters by level, module, length and done, in "Every lesson".

**Done when:** from each first page, a new reader reaches a suitable first lesson in two clicks, and a returning one reaches their place in one.

### Phase 9: Practice and connections (M)

*Three courses that teach together.*

- [x] Quiz and flash cards in AI Frameworks, from its quick checks and glossary.
- [x] Cards and missed questions come back after 1, 3, 7, 16 and 35 days. This stays small: the separate **Recall** app is still on hold.
- [x] One file, `learn-kit/links.json`, connects lessons on related subjects across the courses. The build turns it into "Go deeper", and stops at a dead link.
- [x] Settle who owns shared subjects. AI and Learn both have lessons on graphs, privacy, planning and estimation: check that each pair is really about different things. *Checked 2026-12-24: they are. Learn has graphs as a data structure, the law on personal data, planning a project, and estimating size. AI has graphs as data to learn from, anonymity in models, agents that plan, and estimating in statistics. Graphs and privacy link to each other.*

**Done when:** every path links to another course where a good match exists, and no link is dead.

### Phase 10: Prove it, present it, keep it true (M)

*It stays common ground after this plan is finished.*

- [x] The full check on all three: both looks, every theme with and without high contrast, 320 to 1440px, keyboard only, two tabs, offline, and data from today's versions.
- [x] Speed: Lighthouse Performance 90 or more, the other three 100. Charts and search load only when needed.
- [x] Hub: one **Learn** section with the three courses and "Which course is for you?". Up-to-date numbers and pictures.
- [x] A `promptuary-learn` skill: how the kit works, how to add a lesson, a feature or a fourth course.
- [x] Update `apps.md`, `PLAN.md` and each course's `CLAUDE.md`. AI Frameworks' file still says not to link it from the hub.
- [x] A recheck every quarter: links, framework versions, dates. The date on a lesson changes only after a real check.

**Done when:** all three pass the same checks, and one change to the kit reaches all of them with one command.

---

## 5. Order and stopping points

```
1 Safety → 2 Kit → 3 Calm and amber → 4 Settings → 5 Library → 6 Addresses → 7 Reader → 8 Finding → 9 Practice → 10 Prove
```

- **1 and 2 come first.** Without the kit, everything after it is built three times.
- **5 before 9**, because cards need the library. **6 before 7**, so Share gives a link to the lesson itself.
- The calm design in phase 3 can be drawn while phases 1 and 2 are being built.
- **Good places to pause:** after 3 (one engine, one look), after 5 (same Settings and data), after 8 (same experience).
- In each phase, Learn goes first, then AI, then AI Frameworks.

## 6. Risks

| Risk | What we do |
|---|---|
| Readers lose progress | Tests with today's data first. Names never change. Old data stays for two releases |
| A change to the kit breaks three courses | Each course has its own checks and release. The kit is copied, never loaded live |
| Two looks double the work | Same layout and parts, only the finish differs. The checks run both |
| Three amber courses are hard to tell apart | The name in the header, and three clearly different symbols: cap, spark, layers |
| Old links break | A list of old links is tested on every build |
| AI Frameworks loses its live offices | They stay an add-on with their own tests, and are tried with a real backend before each release |
| The courses feel crowded | Extra tools are in the reader bar or Settings, never in the way of the text |

## 7. Not in this plan

Research, the Blog and the Newsletter (a plan of their own), accounts, sync through a server, certificates, comments, a merged address, a Run button for code (waits for the **Code** idea in `PLAN.md`), a separate Recall app, new courses.

## 8. How it ended

- **Speed, measured on the live pages on 2026-12-24:** Lighthouse Performance 97 to 100 on seven pages, and 100 for Accessibility, Best Practices and SEO.
- **Found on the way and fixed:** charts that were never drawn on slow computers, nine places where a path had a lesson before one that it needs, and hidden quizzes that appeared a moment late with less motion.
- **Shared subjects** (graphs, privacy, planning, estimation) are about different things in Learn and AI. Nothing had to go.
- **Not tested on real phones,** only in Chrome at phone widths. Summarise and Translate were tested with a stand-in for the browser's AI, not with the real model.
