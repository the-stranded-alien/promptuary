---
name: promptuary
description: The family standard for every Promptuary app, and the process for bringing an app up to it. Covers identity (own logo, tab title), app shell, Settings, themes, icons, features, local storage and backup, browser features, on-device AI, accessibility, testing, deploying, releases and scheduled content. Use when asked to fine-tune, polish, align, upgrade, audit or "bring up to pace" any app in this folder (Markdown, Draw, PDF, Todos, Tasks, AI Vault, Notes, Newsletter, Blog, and the AI, Learn and AI Frameworks courses), when apps look or behave differently from each other, when adding a feature that other apps already have, or when asked what an app is missing.
---

# Promptuary: one family of apps

Someone who knows one Promptuary app should know them all: same header, same Settings, same words, same promises. **Markdown (`markdown/`) is the reference.** When this skill doesn't answer a question, do what Markdown does. When Markdown itself breaks a rule here, the rule wins and Markdown is on the list to fix.

This skill says **what every app must have and how to get it there**. The other `promptuary-*` skills say how to do each craft.

## Which file to read

| You are working on | Read |
|---|---|
| Logo, tab title, header, Settings, themes, icons, components, copy | [references/look.md](references/look.md) |
| Saving, backup, restore, undo, sync between tabs, moving old data | [references/data.md](references/data.md) |
| Install, offline, files, share, voice, on-device AI | [references/browser-and-ai.md](references/browser-and-ai.md) |
| Tests, CI, deploys, versions, release notes, live checks | [references/quality.md](references/quality.md) |
| The Newsletter, the Blog, or anything that updates on a schedule | [references/schedules.md](references/schedules.md) |
| What a particular app lacks, and what to do first | [references/apps.md](references/apps.md) |

Then use `promptuary-ui` to build, `promptuary-motion` to animate, `promptuary-charts` for charts, `promptuary-brand` for words, and `promptuary-ship` before calling it done.

**When rules disagree:** this skill and `brand/` > the app's own `CLAUDE.md` or `Guidelines.md` > community skills. One exception: the app's own file wins on how that app works inside (its storage keys, its data model, its publishing steps).

## The levels

Every app has a `kind` in `brand/tokens/tokens.json`: **tool** (Markdown, Draw, PDF, Dev, Todos, Tasks, Notes), **library** (AI Vault), **content** (Newsletter, Blog) or **course** (AI, Learn, AI Frameworks). Finish a level before starting the next.

### Level 1: Family. Every app, no exceptions

- [ ] Its own logo from `brand/logos/`, as favicon, in the header, and as the install icons
- [ ] The tab says only the app's name: `Notes`, or `Trip to the coast · Notes`
- [ ] 56px header, the lock-up on the left, Settings then Help at the far right
- [ ] The 760px Settings dialog with a side list, including Appearance, Storage, Versions and About
- [ ] Light, Dark and System, plus High contrast as a separate switch
- [ ] Current brand tokens, the app's facet, IconPark icons through the wrapper, self-hosted fonts
- [ ] No browser `alert`, `confirm` or `prompt`; no browser dropdowns or date pickers; no `title=` tooltips
- [ ] No accessibility violations, and no sideways scrolling at 320px and up
- [ ] "Runs on your device. Nothing is uploaded." (where true) and a link to the other apps
- [ ] CI that lints, type-checks, tests, builds and checks in Chrome before it deploys

### Level 2: Complete. Every tool and library; content apps where marked ●

- [ ] Installable and works offline ●
- [ ] Command palette on ⌘K / Ctrl K ● and a shortcuts list on `?` ●
- [ ] Help that can be searched, and What's new after an update ●
- [ ] Undo for every delete. Back up and restore everything as one file ●
- [ ] Storage section: space used, and "Keep my data" ●
- [ ] Changes appear in other open tabs ●
- [ ] Helpful empty states, and a first run that shows the app working

### Level 3: Rich. Only where it helps this app's job

- [ ] The additional themes, compact layout, lite mode
- [ ] On-device AI, with a way to do the same thing without it
- [ ] Version history, folders on disk, file handlers, share target, voice, focus timer
- [ ] Links between apps, such as "Open in Markdown"

Level 3 is a menu. A timer doesn't need a graph view. **Consistent doesn't mean crowded:** every feature must serve the thing the app is for.

## Bringing an app up to pace

### 1. Look before touching anything

```bash
git -C <app> status --short && git -C <app> log -3 --oneline   # someone else may be working here
git -C <app> pull --ff-only                                     # always for facet/ and blogs/, which publish themselves
node .claude/skills/promptuary/scripts/audit.mjs <app>          # what the source has
node .claude/skills/promptuary/scripts/family-check.mjs <app> --shots <folder>   # what the live app does
```

Run them from the Promptuary root. If there are uncommitted changes you didn't make, stop and ask before editing. Read the app's `CLAUDE.md` and its row in [apps.md](references/apps.md). **Look at the screenshots** next to Markdown's. Then list every place the app saves data, with its key names: those must survive.

A ✔ from `audit.mjs` means the code is there, not that it works. Try it.

### 2. Agree the plan

Say what will change, in batches, in the order below. Ask only about choices that are really the user's: removing something, changing where data lives, a new permission, anything with a cost.

### 3. Work in this order, one batch at a time

1. **Safety net.** Tests for how saving works today, before changing it. CI, if it has none.
2. **Identity.** Logo, title, manifest, tokens, facet.
3. **Shell.** Header, sidebar, Settings, Help, responsive layout.
4. **Data.** Backup first, then any change to storage, then undo, sync between tabs, storage panel.
5. **Offline.** Service worker and install.
6. **Features.** Palette, shortcuts, What's new, empty states. Then level 3.
7. **Polish.** Motion, spacing, copy, speed.

Every batch leaves the app working and better than before. Take code from the app that does it best ([apps.md](references/apps.md) lists them) and adapt it; don't invent a second version.

### 4. Prove it

- `lint`, types, unit tests and the production build pass.
- The app's Chrome checks pass on the **production build**, in every theme and in high contrast.
- `family-check.mjs <app>=http://127.0.0.1:<port>` reports nothing, or you can explain each line.
- Data saved by the **previous** version opens in the new one. Test it with real old data.
- You looked at screenshots at 1280 and 390, in light and dark.

### 5. Ship

Minor version up, at most four release notes, Help and shortcuts updated: see [quality.md](references/quality.md). Commit and push **only when the user asks**. After the deploy, run `family-check.mjs <app>` on the live site. Then update the app's row in [apps.md](references/apps.md).

## Never

1. **Lose data.** Never rename a storage key, database or store without moving the old data across and testing it. Never overwrite something that couldn't be read.
2. **Upload anything.** No accounts, analytics, remote fonts or CDN scripts. A feature that must use the network is off until the user presses its button, and says so.
3. **Work across apps.** One app folder at a time. Each is its own repo. Changes to `brand/` or this skill are root changes: say so, because they affect every app.
4. **Remove a feature to make apps match.** Move it, restyle it, or put it behind a switch. Ask before removing.
5. **Claim it without checking.** Report what ran, what failed and what was skipped.
6. **Say "facet" to readers.** It's a word for us. Never in any interface or page.

## Keep this skill true

When an app changes level, or a better way is found, update the reference file in the same piece of work. When a rule turns out wrong, fix the rule here instead of quietly making an exception in one app.
