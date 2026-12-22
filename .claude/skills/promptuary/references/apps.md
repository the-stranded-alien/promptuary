# The apps: where each one is, and what to do next

Measured 2026-12-22 on the live sites and the source. **Run `audit.mjs` and `family-check.mjs` again before starting:** this page gets old. Update an app's row when its level changes.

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
| One small browser check | `notes/e2e/check.mjs`, `tasks/e2e/check.mjs` |
| Keeping the last build's files | `markdown/scripts/keep-previous-assets.mjs` |
| Migrations and crash recovery | `draw/` (`pdrawFormat`, workspace database) |

## All apps, first

The same small changes in every app, best done as one short round:

1. The tab says "Promptuary …" → the app's name only.
2. All share one favicon → its own logo, in the header and install icons too.
3. `og:site_name` is missing in Markdown, Draw, PDF, Todos, Tasks and Notes.
4. Header ends with Settings, then Help. Only Markdown does today.
5. Mark at 28px, and the name in the app's colour.

The user must tick **Enforce HTTPS** for PDF, Todos, Notes, Newsletter and Blog: `http://` still answers there without going to `https://`.

## Where each app is

| App | Level today | Settings | Offline | Palette | Backup | Checks in CI |
|---|---|---|---|---|---|---|
| Markdown | 3, with small gaps in 1 | full | yes | yes | zip | **build only** |
| Todos | 2 | side list, no Versions section | yes | yes | yes | lint, tests, build |
| Newsletter | 2 | 780px, order differs | yes | yes | yes | all |
| Draw | 2, 1 not finished | side list, own names | yes | yes | yes | all |
| AI Vault | 2, small library | 780px, order differs | yes | yes | yes | all |
| PDF | 2 except backup | order differs | yes | yes | **no** | all |
| Blog | 1 not finished | 880px, own style | **no** | search | not needed | **build and posts only** |
| Notes | 1 not finished | one page | **no** | **no** | yes | lint, tests, browser |
| Tasks | 1 not finished | one page | **no** | **no** | **no** | lint, tests, browser |

## App by app

Order of work: **Notes, Tasks, Blog**, then Draw, PDF, Todos, AI Vault, Newsletter, Markdown. The first three are furthest from the family.

### Notes (amber, tool)
1. Settings as the standard dialog: Appearance, Storage, Versions, About. Shortcuts move to Help.
2. Service worker and install. It says it works in your browser, but a reload offline fails.
3. Move notes from `notes-list` and `notes-content-<id>` to IndexedDB, with the old keys kept. Images fill localStorage quickly.
4. Storage panel, Keep my data.
5. ⌘K palette that finds notes, `?` shortcuts, Help, What's new.
6. Known bug: typing the instant after New note can lose the first letter, as the editor gets focus a moment late.
7. Later: Sepia, tags or folders, pinned notes, version history, AI (summarise, fix writing, title), Open in Markdown.

### Tasks (coral, tool): a focus timer with tasks
1. Standard Settings, and no Save button: changes apply at once.
2. **Backup and restore.** It has none, so clearing the browser loses everything.
3. Service worker. A timer should work on a train.
4. Palette, `?`, Help. Keys for start, pause and skip.
5. Changes in other tabs: two tabs can run two timers today. One timer, shown in both.
6. The tab already shows the time left; make it `12:41 · Tasks`. Notification at the end if the person turns it on.
7. Has no `CLAUDE.md`.
8. Todos has a Pomodoro as well. Keep both simple, and don't grow the same feature twice.

### Blog (amber, content)
1. Manifest, service worker, apple icon.
2. Unit tests and a browser check with axe. CI on Node 24 with lint and tests. It publishes daily with only a build check.
3. Settings 760px and radius 18, with sections named as in the family: Appearance, Accessibility, Reading, Features, Storage, Versions, About.
4. Header 56px, not 65.
5. It has a switch for on-device AI, under its own name. Call it Hide AI features, in Features.
6. Its looks (Glass, Brutal, Retro, Minimal) are its own and stay.

### Draw (magenta, tool)
1. **It asks `esm.sh` for Chinese fonts on every visit.** Its security policy blocks them (230 errors), so nothing leaves, but the cause should go. `EXCALIDRAW_ASSET_PATH` is set, and Excalidraw still adds its own CDN as a second place to look: serve that font from the app, or take the fallback out.
2. Header 56px, not 52. No `h1`. One button without a name; five `title=` tooltips.
3. Sections: "Data & backup" → Storage, "Behavior" → Features, add Versions, Shortcuts → Help.
4. Apple icon, brand tokens (three icon rules behind), Node 24, changes in other tabs, Hide AI features.
5. American spelling ("color", "Behavior"): change all of it at once.
6. `forgeboard-*` names stay for ever.

### PDF (teal, tool)
1. **Backup** for saved forms, invoices, shop products and bill numbers. Bills can't be made again.
2. "Keep my data", as people keep business details there.
3. Settings order: Appearance, Storage, Versions, About. "Settings" in bold like the rest.
4. Changes in other tabs, most of all bill numbers.
5. Long list of tools: search first, recent and favourite tools at the top.

### Todos (teal, tool)
1. Versions as its own section in Settings; icons in the side list.
2. Header order: theme moves left of Settings and Help.
3. Has no `CLAUDE.md`. Its `sw.js` and AI are good models for others.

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

## Agreed exceptions

| App | Differs in | Why |
|---|---|---|
| Newsletter | reading fonts, outline icons, larger name | it's for reading (agreed 2026-12-22) |
| Blog | four looks, 12 themes | part of its identity |
| Hub | Brutal, Glass and Retro looks; the five-colour logo | it stands for all of them |
| Draw | start-up size | the canvas library |

Anything else that differs is something to fix. A new exception needs the user's yes and a row here.
