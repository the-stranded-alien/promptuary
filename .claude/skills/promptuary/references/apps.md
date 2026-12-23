# The apps: where each one is, and what to do next

Measured 2026-12-22, updated 2026-12-23 on the live sites and the source. **Run `audit.mjs` and `family-check.mjs` again before starting:** this page gets old. Update an app's row when its level changes.

## Best version of each thing

Copy from here, then adapt.

| Need | Take it from |
|---|---|
| Settings dialog, theme cards, install card, storage panel | `markdown/src/components/SettingsDialog.jsx`, `StorageDialog.jsx`, `markdown/src/appInstall.js` |
| Additional themes | `markdown/src/themes.js`, `todos/src/themes.js` |
| Dialog keys and focus, confirm, empty state, tooltip in scrolling areas | `markdown/src/useDialogKeys.js`, `components/ConfirmDialog.jsx`, `EmptyState.jsx`, `GlobalTooltip.jsx` |
| Backup and restore (zip) | `markdown/src/backup.js` |
| Offline and update notice | `todos/src/sw.js`, `todos/src/pwa.js` (small); `markdown/public/sw.js` (with share target) |
| On-device AI | `markdown/src/onDeviceAi.js` |
| CI with browser tests | `pdf/.github/workflows/` |
| Browser tests in TypeScript with axe | `ai_vault/`, `pdf/` |
| One small browser check, covering everything in level 2 | `notes/e2e/check.mjs` |
| Settings, Help, ⌘K, What's new, theme and offline in a small Next.js app | `notes/src/components/`, `notes/src/lib/look.ts`, `pwa.ts`, `notes/scripts/offline.mjs` |
| Keeping the last build's files | `markdown/scripts/keep-previous-assets.mjs` |
| Migrations and crash recovery | `draw/` (`pdrawFormat`, workspace database) |
| Two tabs changing one document | `draw/src/lib/sceneMerge.ts`, `tabs.ts`, `components/studio/useBoards.ts` |
| Messages inside an open dialog | `draw/src/components/studio/Toasts.tsx`, `blogs/src/components/ToastRegion.tsx` |

## All apps, first

Done in every app on 2026-12-23: the tab says the app's name, each has its own logo, `og:site_name`, Settings then Help last in the header, a 28px mark. `family-check.mjs` finds it if one slips back.

**Enforce HTTPS** is on for every live site (checked 2026-12-23). A new site needs it ticked once its certificate is ready.

## Where each app is

| App | Level today | Settings | Offline | Palette | Backup | Checks in CI |
|---|---|---|---|---|---|---|
| Markdown | 3 (4.7) | full | yes | yes | zip | all |
| Todos | 2 (0.4) | full | yes | yes | yes | all |
| Newsletter | 2 (2.1) | full | yes | yes | yes | all |
| Draw | 2 (1.0.0-rc.2) | full | yes | yes | yes | all |
| AI Vault | 2 (2.0), and level 3 for folder sync, version history and the tour | full | yes | yes | yes | all |
| PDF | 2 (2.2) | full | yes | yes | yes | all |
| Dev | 2 (0.1) | full | yes | yes | yes, settings | all |
| Blog | 2 (2.2.0) | full | yes | yes | yes | all |
| Research | 2 (0.1.0) | full | yes | yes | yes | all |
| Notes | 2 (0.3.0) | full | yes | yes | yes | all |
| Tasks | 2 (0.3.0) | full | yes | yes | yes | all |

## App by app

Every app is at level 2 or higher. What's left for each is under "Later".

### Notes (amber, tool): brought up to level 2 in 0.3.0
Its Settings, Help, palette, What's new, offline copy and checks are small, in TypeScript and Next.js: **the best starting point for small apps.**
1. Notes stay in localStorage on purpose: text only, about 5 MB, and it saves instantly when the tab closes. Move them to IndexedDB only together with images.
2. Later: Sepia, tags or folders, pinned notes, version history, AI (summarise, fix writing, title), Open in Markdown.

### Tasks (coral, tool): brought up to level 2 in 0.3.0
A focus timer with tasks. Its saved-value store and shared timer are the pattern for anything that must agree between tabs: `tasks/src/lib/store.ts` and `tasks/src/components/useTimer.ts`.
1. Later: rename a task, choose its number of sessions, reorder by dragging, a weekly chart of focus time.
2. Todos has a Pomodoro as well. Keep both simple, and don't grow the same feature twice.

### Blog (amber, content): brought up to level 2 in 2.2.0
Its looks (Glass, Brutal, Retro, Minimal) and 12 themes are its own and stay. Best small example of an offline copy for a content site, and of saved items with backup.
1. It publishes itself every day at 07:00 IST. Fetch before working and again before pushing.
2. Later: search inside the text of posts, series of posts.

### Research (amber, content): 0.1, at level 2
Grew from the Blog's shell, with one look (squared paper) and System, Light, Dark and Sepia. `scripts/check-facts.mjs` compares every number on a page with the paper's own text: take it from there if another app needs facts checked against a source.
1. It publishes itself on Monday, Wednesday and Friday at 09:30 IST. Fetch before working and again before pushing.
2. Pages from the start are `depth: brief`, written from the main parts of each paper. New ones are `deep`, and the checks refuse anything else.
3. Later: rewrite the most important brief pages in depth, series of papers on one subject.

### Draw (magenta, tool): brought up to level 2 in 1.0.0-rc.2
The model for two tabs on one document, and for Undo everywhere.
1. After an upgrade of the canvas engine the build stops if `scripts/after-build.mjs` finds nothing to change. Look at what the engine does now, then adjust it.
2. `forgeboard-*` names stay for ever.
3. Its canvas toolbar belongs to the engine, so `family-check` skips it (tooltips by `title=`, one button without a name).
4. Later: explain a diagram on the device, a trash for boards.

### PDF (teal, tool): brought up to level 2 in 2.2
`src/lib/store.ts` (`useSaved`) is the smallest good pattern for saved values shared by every tab, and `src/lib/backup.ts` for backing up an app that keeps many separate values.
1. A new key for people's work must be added to `backup.ts`.
2. Later: summarise and translate a document's text on the device, a list of past invoices.

### Dev (teal, tool): 0.2, at level 2
45 tools in nine groups. Its canvas graph (`dev/src/lib/graph/`) handles very large data and has a text version beside it: take it from there if another app needs a graph of data. The folding sidebar groups with a filter come from PDF. Its production build has a content security policy that allows no other site, the pattern for any app that promises nothing leaves the device: `dev/vite.config.ts`, with the theme script in `public/theme.js`.
1. What people paste is never saved. A test looks for it in every kind of browser storage.
2. Later: SQL and XML formatting, Markdown tables, QR codes, a share target.

### Todos (teal, tool): brought up to level 2 in 0.3
`src/components/RestoreDialog.jsx` is the best restore (what's inside, add or replace, undo), `src/db.js` reports every failed write, and `e2e/run.mjs` runs all browser checks side by side.
1. Its copy of the brand tokens adds `.theme-scope` for the theme previews. Keep that when re-copying.
2. Later: plan a day from a paragraph, on the device.

### AI Vault (violet, library): brought up to level 2 in 1.1
A Next.js static site with a full offline copy: `worker/sw.js` keeps the shell at once and every page in the background, `scripts/offline.mjs` writes the lists. `useTopDialog` in `components/ui.tsx` draws messages inside the open dialog.
Since 2.0: people's own entries (IndexedDB, `lib/ownDb.ts`), import and export, sync to a folder (`lib/sync.ts`), bundles (`lib/bundles.ts`), tool guides with sources and dates, a tour. `scripts/index.mjs` keeps shared data out of every page: copy that for any static site whose pages carry the same large index.
1. Later: try a prompt on the device, share one entry by link, Open in Markdown.

### Newsletter (amber, content): brought up to level 2 in 2.1
1. It publishes itself at 11:59 and 23:59 IST. Fetch before working and again before pushing. `VERSION` in `public/sw.js` changes with an app release only.
2. Its reading fonts, outline icons and bold name are agreed exceptions.

### Markdown (violet, tool): the reference
The model for browser checks: `scripts/browser.mjs` runs four groups side by side, `scripts/browser-checks.mjs` has axe in all 14 themes with and without high contrast, header buttons on the screen at 11 widths, exports opened with no network, and offline.
1. What it exports asks no other server for anything (`src/exportAssets.js`). Keep it so.
2. Later: `src/App.jsx` is very large. Move parts out when you touch them.

### AI and Learn (amber): courses, live since 2026-12-23
- `ai.promptuary.in`: a course on AI. `learn.promptuary.in`: software engineering, cloud, distributed systems, databases, AI and system design. Static pages, free, no account.
- Folders `ai/` and `learn/`, each its own repo with a `CLAUDE.md` on how lessons are written. They share one engine with AI Frameworks: `learn-kit/`, copied into each by `scripts/sync-learn-kit.sh --write`. Never change a copy inside a course.
- What a course has: everything in level 1, plus a clear path through lessons, progress saved in the browser with backup, search across lessons, code that can be copied, diagrams as text, offline lessons, read aloud, printed pages.
- Lessons go out of date: each shows when it was last checked. Every fact has a source, as in the Blog.
- AI exists in both. Learn links to the AI course for the depth and doesn't copy it.

### AI Frameworks (amber, course, part of Learn)
- Folder `ai-frame/`, address `ai-frameworks.promptuary.in`. It is the first Learn course. The broader AI course (`ai`) is a separate product.
- It adopts the family look without React: the header, Settings, Help and search are plain modules in `web/static/shell.js`, and icons come from `tools/build-icons.mjs`.
- Live since 2026-12-23. Only `web/static` is deployed. Still missing: offline lessons (service worker). Its header is 2px taller because of the thick line.

## Agreed exceptions

| App | Differs in | Why |
|---|---|---|
| Newsletter | reading fonts, outline icons, larger name | it's for reading (agreed 2026-12-22) |
| The three courses | two looks, Calm (default) and Bold (neubrutalism); a choice of lesson and code fonts, size and spacing | asked for by the user (agreed 2026-12-23) |
| Blog | four looks, 12 themes | part of its identity |
| Hub | Brutal, Glass and Retro looks; the five-colour logo | it stands for all of them |
| Draw | start-up size | the canvas library |

Anything else that differs is something to fix. A new exception needs the user's yes and a row here.
