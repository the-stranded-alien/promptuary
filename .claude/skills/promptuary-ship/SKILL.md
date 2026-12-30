---
name: promptuary-ship
description: Verify and release a change in any Promptuary app. Covers lint, unit tests, production build, real-Chrome browser checks (themes, high contrast, axe, viewport widths, icons, console errors), the brand audit, version bump and release notes, Help updates and the release checklist. Use before saying a Promptuary change is done, and before any commit, push or deploy the user asks for.
---

# Ship a Promptuary change

The full rules are in `docs/ENGINEERING.md` §8–10 at the Promptuary root. The deeper reference is `markdown/Guidelines.md` §12. **A failing check blocks the release until it is fixed and rerun.**

## 1. Static checks (in the app folder)

```bash
npx eslint .            # zero problems
npx vitest run          # passes (or the app's test script)
npm run build           # succeeds
node ../.claude/skills/promptuary-ui/scripts/brand-audit.mjs src   # new findings must be fixed or explained
```

Also check by hand:
- JSX tags whose components are never imported (ESLint misses these).
- `useCallback`/`useMemo` dependency arrays that reference a `const` declared later. This blanks the app with a temporal-dead-zone error.

## 2. Browser checks on the production build

Serve the build (`npm run preview`, or a static server on `out/`), then drive **real Chrome** with Playwright (`playwright-core`, `executablePath` set to the installed Chrome), or with the Chrome browser tools.

- [ ] App boots with no blank screen. No `pageerror` or console errors.
- [ ] The changed feature works end to end and persists across a reload.
- [ ] Light, dark, **high contrast** (on both). Screenshots taken **and looked at**.
- [ ] axe: zero violations in each theme (wait about 400ms for entrance animations; exclude `:disabled` from contrast).
- [ ] No element has a computed colour of `rgb(10, 11, 1–4)` (unmapped IconPark slots).
- [ ] 1280, 1100, 900px: header items don't overlap. 390px: no horizontal scroll.
- [ ] No control has the browser's own look: dropdowns, date pickers, checkboxes, sliders. Each one was seen **open** in a screenshot.
- [ ] Every new menu, dialog and tooltip opens near both viewport edges, stays on screen, and closes with Escape. Focus returns.
- [ ] Icon buttons keep a round hover. Each has an aria-label and a tooltip with the same words.
- [ ] The tab shows only the app's name, with the app's own icon. `node ../.claude/skills/promptuary/scripts/family-check.mjs <app>=<local address>` reports nothing new.
- [ ] Reduced motion on: no entrance animations or WebGL loops. Content still visible.

## 3. Release bookkeeping (same commit)

- [ ] Bump the minor version (1.3 → 1.4) in the app's version file and/or `package.json`. Major only when the user asks.
- [ ] Release-notes entry at the top: date + at most 4 meaningful points (skip small fixes). Keep all old entries.
- [ ] In-app Help, shortcuts sheet and About updated for new or changed features. Wording matches the button labels.
- [ ] `CHANGELOG.md` if the app keeps one. Tag `vX.Y.Z` if the app tags releases.

## 4. Commit and push (only when the user asks)

- Small batches. Each batch verified before it's pushed.
- Never commit secrets, `.env` files or local settings.
- After deploy: load the live site, confirm the **new** bundle hash is served (not a cached service worker), and smoke-test once more.

## Report

Tell the user what was checked and the result of each check, including anything skipped and why, and any pre-existing bugs found. Never call it done while a check is failing.

## Pair with

`webapp-testing` (Playwright helpers, `with_server.py`), `web-design-guidelines` (UI, accessibility and UX review of changed files), `web-perf` (Core Web Vitals on the production build) and `vercel-react-best-practices` (review React changes). Promptuary rules win on any conflict (see `docs/SKILLS.md`).
