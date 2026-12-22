# Promptuary plan

> *Promptuary* (Latin *promptuarium*): a storehouse, a place you draw what you need from, ready to hand.
> **The unified hub for AI skills, knowledge, and dev tools.**

Written 2026-12-06. This plan covers where every Promptuary project stands today, the decisions that need an owner, and the order of work from here. Sizes are rough: **S** is a day or less of focused work, **M** a few days, **L** a week or more.

---

## 1. Where we are

| Project | Folder | Facet | Address | State | Repo |
|---|---|---|---|---|---|
| **Hub website** | `website/` | violet | promptuary.in | **Live.** Home, `/markdown/`, `/draw/`, `/newsletter/`, `/blog/`, `/pdf/`, `/todos/`, `/tasks/`; Brutal, Glass (liquid glass) and Retro looks | root repo `promptuary` |
| **Markdown** | `markdown/` | violet | markdown.promptuary.in | **Live, 4.6.** Brand migrated, 0 audit issues, 197 tests | `promptuary-markdown` |
| **Draw** | `draw/` | magenta | draw.promptuary.in | **Live, 1.0.0-rc.1.** Brand migrated, e2e + visual + axe tests | `promptuary-draw` |
| **Blog** | `blogs/` | amber | blogs.promptuary.in | **Live, 2.1.0, launched 2026-12-22.** Technical posts only; 4 looks × 12 themes, on-device listen/summarize/translate; daily cloud task adds 1–2 researched posts | `promptuary-blogs` |
| **PDF** | `pdf/` | teal | pdf.promptuary.in | **Live, 1.1, launched 2026-12-22.** Thirteen PDF, image and document tools that run in the browser | `promptuary-pdf` |
| **AI Vault** | `ai_vault/` | violet | [vault.promptuary.in](https://vault.promptuary.in) | **Live, 1.0.0** (2026-12-22). Search, favourites, notes, 27 unit + 7 browser tests | `promptuary-vault` |
| **Todos** | `todos/` | teal | todos.promptuary.in | **Live, on brand (0.2.0, 2026-12-22).** 9.3k lines, 16 test files, IconPark already, 18 batches done (trash, repeats, reminders, board, Pomodoro, share links, on-device AI). Original repo `todos` | `promptuary-todos` |
| **Tasks** (Pomodoro) | `tasks/` | coral | tasks.promptuary.in | **Live since 2026-12-22,** on brand (0.2.0). Small Next.js timer app, IconPark, unit tests and a real-Chrome check (`npm run check`) | `promptuary-tasks` |
| **Notes** | `notes/` | amber | [notes.promptuary.in](https://notes.promptuary.in) | **Live, on the brand, 0.2.0** (2026-12-22). Search, Undo, backup, 10 unit tests + real-Chrome checks | `promptuary-notes` |
| **Newsletter** | `facet/` | amber | news.promptuary.in | **2.0.1 live since 2026-12-22**, published twice a day by a Claude scheduled task. Every version from 1.1 to 2.0 in `facet/PLAN.md` is released. An edition for every day since 1 November, views, archive, reading list, notes, Compose with email export, stats, print and PDF, offline; 159 unit + 53 browser tests. Sending email is not set up yet | `promptuary-facet` |
| **AI** (course) | — | violet | ai.promptuary.in | Planned: a static course on AI | — |
| **Learn** (course) | — | amber | learn.promptuary.in | Planned: a static course on software engineering, cloud, distributed systems, databases, AI and system design | — |

**Shared foundation (done):** `brand/` (tokens, Tailwind bridge, ECharts theme, motion presets, IconPark wrapper, components registry), `docs/ENGINEERING.md`, `docs/UI-LIBRARIES.md`, 8 `promptuary-*` skills, 18 reviewed community skills, and the Design System page.

**Overlaps to resolve:** Markdown already has Daily Notes (overlaps **Notes**), and Todos already has Pomodoro in focus mode (overlaps **Tasks**). See decisions D1 and D2.

---

## 2. Principles every step keeps

1. **Private by default.** No accounts, no servers holding user data, no telemetry. Anything that must touch a server (newsletter sending) is the exception, chosen deliberately and explained to users.
2. **Never lose data.** Undo, version history, backups, and a migration path whenever storage changes shape.
3. **One brand.** Tokens only, the app's facet, IconPark only, Inter / JetBrains Mono bundled, the brand voice.
4. **Accessible and verified.** Zero axe violations in every theme, real Chrome on the production build, 390px without horizontal scroll.
5. **Ship small and versioned.** Every deploy bumps the version and adds release notes; CI must pass before Pages deploys.

---

## 3. Decisions needed

| # | Decision | Recommendation | Why |
|---|---|---|---|
| **D1** | What happens to **Notes**? | **Decided 2026-12-22: Notes stays its own app.** Earlier suggestion: **Fold it into Markdown** and retire the separate app. Markdown's Daily Notes become the "quick notes" experience; add a fast capture view if needed. | Notes is 690 lines with no tests; Markdown already stores notes privately with search, sync and export. Two editors split effort and confuse the story. |
| **D2** | What happens to **Tasks** (Pomodoro)? | **Fold it into Todos.** Todos already has Pomodoro in focus mode; port anything Tasks does better (sounds, stats), then retire Tasks. | One focus-and-tasks app is easier to make excellent than two thin ones. |
| **D3** | Todos' facet | If D2 is accepted, move Todos to **coral (Focus)** and keep teal free for future dev utilities. | Teal is "Dev tools"; a to-do app is a focus tool. |
| **D4** | Old-domain data for Todos and AI Vault | Keep the old `*.guptasahil.in` sites alive for a while with a banner and an **Export** button, then a static "moved" page. | Browser data belongs to the old address. You waived this for Markdown and Draw; Todos is the app most likely to hold real personal data. |
| **D5** | Newsletter sending service | **Buttondown** or **Resend** (skill available) with double opt-in; the signup form is the only server touchpoint on the site. | Keeps the "no server" promise for the tools while making the newsletter possible. |
| **D6** | Lessons format | **Decided 2026-12-22: two courses on their own addresses,** ai.promptuary.in and learn.promptuary.in, both static. Earlier suggestion: start as **static pages on the hub** (`/lessons/…`) written in Markdown, before deciding whether it needs its own app. | Lowest effort; good for SEO; reuses the website looks. |
| **D7** | Draw 1.0.0 final | Promote **rc.1 → 1.0.0** after a week of real use with no data-loss bugs. | rc.1 has been live since the domain move. |

---

## 4. The order of work

### Phase 0: Housekeeping (S, do first)

- [ ] **Brand sync tooling.** Add `scripts/sync-brand.sh` that copies `brand/tokens/promptuary.css` (and the Tailwind bridge) into each migrated app, plus a CI check in each app that fails when its copy drifts from a pinned brand version. Re-sync Markdown and Draw now (they lack the new slot-3/slot-4 icon rules).
- [ ] **CI runtime.** Markdown's workflow still builds on Node 20, which GitHub has deprecated; move it to Node 22 (or 24 as in Todos) and bump `actions/*` to versions on Node 24.
- [ ] **Markdown follow-ups:** published websites still link Google Fonts for non-default document styles (bundle them like the app does); fix the occasional table-editor test flake.
- [ ] **Website basics:** `sitemap.xml`, `robots.txt`, a proper Open Graph image per page (logo + prism on the brand background), and `og:image` alt text.
- [ ] **Root map.** Add `Prompts/` (AI Vault) and this plan to the map in `CLAUDE.md`, and the `/markdown/` and `/draw/` pages to the website section.

### Phase 1: AI Vault, the "AI skills" core (M–L)

The tagline promises AI skills first, and AI Vault is the product that delivers it. It already works and has content.

- [x] Rename the folder (to `ai_vault/`) and the product to **Promptuary AI Vault**. Repo `promptuary-vault`; domain **vault.promptuary.in**; violet facet.
- [ ] Brand migration with the `promptuary-ui` checklist: tokens, IconPark wrapper, bundled fonts, light/dark/high contrast, axe in every theme, 390px.
- [ ] Content model: keep `config/resources.json` + `resources/` as the source; add schema validation in CI so a bad entry can't break the build.
- [ ] Features that make it a tool, not just a list: search across everything, copy with one click, **favourites and personal notes stored locally**, "Use in Claude / ChatGPT" copy formats, filter by type and tag, and a "what's new" list.
- [ ] Bring in the root `.claude/skills/promptuary-*` and the reviewed community skills as browsable entries (with sources and licences).
- [ ] Tests (Vitest for the data and search; one Playwright smoke + axe pass), version 1.0, release notes.
- [x] Website: add an AI Vault card and a `/vault/` page in the same style as Markdown and Draw.

### Phase 2: Todos (+ Tasks), the "Focus" tool (L)

- [ ] Decide D2 and D3. If accepted, port Tasks' best parts into Todos' Pomodoro and retire Tasks.
- [ ] Brand migration: Todos is already close (IconPark, tokens, themes from its own plan). Switch to the shared `brand/` tokens, the Promptuary lock-up and icons, and the facet colour.
- [ ] Finish its own plan's open items: **sync to a folder** (L), **Plan my day** (M), **on-device AI smart quick-add and weekly review** (M).
- [ ] Domain move to **todos.promptuary.in** with the old-address export banner (D4).
- [ ] New repo `promptuary-todos`, CI gate, release notes, website card and `/todos/` page.

### Phase 3: Knowledge: Newsletter and the two courses (M each)

- [x] **The Newsletter's site and composer** (`facet/`): editions on the web with an archive, RSS, reading list and notes on the device, and Compose, which exports each edition as JSON and as `promptuary-email` HTML.
- [x] **The Newsletter, on the hub:** available now on the home page, with a page at `/newsletter/`.
- [ ] **The Newsletter, by email:** pick the service (D5); build the signup (amber accent, double opt-in) and decide how often it goes out; put the service's unsubscribe tag in the exported email.
- [ ] **Courses:** AI at ai.promptuary.in and Learn at learn.promptuary.in (D6). Agree an outline for each, then start with five lessons, including real workflows with the apps: writing prompts in Markdown, drawing an architecture in Draw, using AI Vault. Link them from the app pages.

### Phase 4: Retire or fold the leftovers (S each)

- [x] **Notes** is its own app (D1 decided 2026-12-22). No longer planned: if D1 is accepted, add an import path in Markdown for Notes' saved data (it is HTML from TipTap, which Markdown's paste-to-Markdown already handles), leave a "moved" page on notes.guptasahil.in with an export button, and remove Notes from the roadmap and brand map.
- [ ] **Tasks:** after Phase 2, the same retirement path.
- [ ] Update `brand/BRAND.md` §10, `tokens.json` and the Design System page each time a product moves, merges or retires.

### Phase 5: The hub as a real home (ongoing)

- [ ] A **changelog page** (`/changelog/`) that gathers release notes from every app.
- [ ] A **status of everything** strip on the home page (live / beta / planned) driven by one JSON file, so the site never goes stale.
- [ ] Per-tool screenshots or short looping videos (generated from the apps' own e2e tests) to replace the illustrations where helpful.
- [ ] Lighthouse targets kept: Performance ≥ 90, Accessibility 100, Best practices 100, SEO 100.

---

## 5. Per-project checklist ("migrated" means all of these)

1. Own repo `promptuary-<name>`, deploys on push to `main` only after lint, tests and build pass.
2. Address `<name>.promptuary.in`, CNAME + DNS, HTTPS on.
3. Brand: tokens copied from `brand/` (synced by script), facet set, Promptuary lock-up, IconPark through the wrapper, bundled fonts, no `title=` tooltips, no native dialogs.
4. Light, dark and high contrast with zero axe violations; 390px with no horizontal scroll; reduced motion respected.
5. Never lose data: undo, backups, storage-format version with tested migrations.
6. Offline: service worker with versioned caches; installable.
7. Version number, release notes, Help updated.
8. A page on promptuary.in with every feature, and a card on the home page.

| Project | Migrated? | Missing |
|---|---|---|
| Markdown | ✅ | Brand sync script, Node 22 CI |
| Draw | ✅ | Brand sync script, 1.0.0 final |
| AI Vault | ✅ | Live at vault.promptuary.in |
| Todos | ⬜ | Brand, repo, domain, page (Phase 2) |
| Tasks, Notes | — | Folded in if D1/D2 are accepted |

---

## 6. Risks

| Risk | Mitigation |
|---|---|
| Brand copies drift between apps | Sync script + CI drift check (Phase 0) |
| Users lose data when an app changes address | Export banner on the old address before switching DNS (D4) |
| Two overlapping apps each stay half-finished | Fold Notes and Tasks in (D1, D2) |
| GitHub Actions runtime deprecations break deploys | Keep workflows on a supported Node and current `actions/*` versions; Phase 0 |
| The newsletter adds the first server dependency | One clearly-labelled signup form, double opt-in, no tracking pixels (D5) |
| Website copy goes stale as tools ship | One status JSON for the site (Phase 5) |

---

## 7. Next three actions

1. Answer D1–D7 (one line each is enough).
2. Phase 0 housekeeping: brand sync script, re-sync Markdown and Draw, Node 22 in Markdown's CI.
3. Start Phase 1: AI Vault brand migration and move to vault.promptuary.in.
