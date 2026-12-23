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

The same small changes in every app, best done as one short round:

1. The tab says "Promptuary …" → the app's name only.
2. All share one favicon → its own logo, in the header and install icons too.
3. `og:site_name` is missing in Markdown.
4. Header ends with Settings, then Help. Markdown, Notes, Tasks, Blog, Draw, PDF and Todos do.
5. Mark at 28px, and the name in the app's colour.

The user must tick **Enforce HTTPS** for PDF, Todos, Notes, Newsletter and Blog: `http://` still answers there without going to `https://`.

## Where each app is

| App | Level today | Settings | Offline | Palette | Backup | Checks in CI |
|---|---|---|---|---|---|---|
| Markdown | 3, with small gaps in 1 | full | yes | yes | zip | **build only** |
| Todos | 2 (0.3) | full | yes | yes | yes | all |
| Newsletter | 2 | 780px, order differs | yes | yes | yes | all |
| Draw | 2 (1.0.0-rc.2) | full | yes | yes | yes | all |
| AI Vault | 2, small library | 780px, order differs | yes | yes | yes | all |
| PDF | 2 (2.2) | full | yes | yes | yes | all |
| Blog | 2 (2.2.0) | full | yes | yes | yes | all |
| Notes | 2 (0.3.0) | full | yes | yes | yes | all |
| Tasks | 2 (0.3.0) | full | yes | yes | yes | all |

## App by app

Order of work: AI Vault, Newsletter, Markdown. Notes, Tasks, Blog, Draw, PDF and Todos are done.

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

### Todos (teal, tool): brought up to level 2 in 0.3
`src/components/RestoreDialog.jsx` is the best restore (what's inside, add or replace, undo), `src/db.js` reports every failed write, and `e2e/run.mjs` runs all browser checks side by side.
1. Its copy of the brand tokens adds `.theme-scope` for the theme previews. Keep that when re-copying.
2. Later: plan a day from a paragraph, on the device.

### AI Vault (violet, library)
1. Apple icon and a maskable icon. Settings 760px, About last.
2. Later: try a prompt on the device, own prompts, import and export of single items, Open in Markdown.

### Newsletter (amber, content)
1. Settings 760px, About last. Its AI switch gets the family name, Hide AI features.
2. Its reading fonts, outline icons and bold name are agreed exceptions.

### Markdown (violet, tool): the reference
1. CI runs only the build, on Node 20. It should run lint, 197 tests and browser checks: the reference app has the weakest gate.
2. `package.json` says 0.0.0. Brand tokens are three icon rules behind. No `CLAUDE.md`; no link to the other apps.
3. Exported websites with some styles load fonts from Google. Bundle them or use system fonts.

### AI and Learn (planned courses)
- `ai.promptuary.in`: a course on AI. `learn.promptuary.in`: software engineering, cloud, distributed systems, databases, AI and system design. Static pages, free, no account.
- Start from `promptuary-new-app` as content sites. Everything in level 1, plus: a clear path through lessons, progress saved in the browser with backup, search across lessons, code that can be copied, diagrams as text, offline lessons, read aloud, printed pages.
- Lessons go out of date: each shows when it was last checked. Every fact has a source, as in the Blog.
- AI exists in both. Learn links to the AI course for the depth and doesn't copy it.

### AI Frameworks (amber, course, part of Learn)
- Folder `ai-frame/`, address `ai-frameworks.promptuary.in`. It is the first Learn course. The broader AI course (`ai`) is a separate product.
- It adopts the family look without React: the header, Settings, Help and search are plain modules in `web/static/shell.js`, and icons come from `tools/build-icons.mjs`.
- Live since 2026-12-23. Only `web/static` is deployed. Still missing: offline lessons (service worker), a link from the hub. Its header is 2px taller because of the thick line.

## Agreed exceptions

| App | Differs in | Why |
|---|---|---|
| Newsletter | reading fonts, outline icons, larger name | it's for reading (agreed 2026-12-22) |
| AI Frameworks | neubrutalism; a choice of lesson and code fonts, size and spacing | asked for by the user (agreed 2026-12-23) |
| Blog | four looks, 12 themes | part of its identity |
| Hub | Brutal, Glass and Retro looks; the five-colour logo | it stands for all of them |
| Draw | start-up size | the canvas library |

Anything else that differs is something to fix. A new exception needs the user's yes and a row here.
