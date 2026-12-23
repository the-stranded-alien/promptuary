# Quality: tests, deploys, releases

Contents: [Tests](#tests) · [Browser checks](#browser-checks) · [CI](#ci) · [Deploying](#deploying) · [Versions and release notes](#versions-and-release-notes) · [Live check](#live-check) · [Speed](#speed) · [Repo](#repo) · [Known traps](#known-traps)

## Tests

One command runs everything that doesn't need a browser: `npm run check` = lint + types + unit tests. Then `npm run build`, then `npm run test:browser` on that build.

| Must be tested | Why |
|---|---|
| Saving and loading, with data from **every** earlier version | the promise |
| Unreadable, half-missing and full storage | where data is lost |
| Back up → empty → restore gives the same thing | the promise |
| Dates: midnight, time zones, summer time, 29 February, end of month | Todos, Tasks, Newsletter |
| Anything that turns one format into another | quiet mistakes |
| Search ranking, filters, sorting | easy to break |
| Release notes: versions in order, four points at most | a two-line test |

A bug fix starts with a test that fails. Don't test styling details or copy another tool's tests. Never weaken a test to make it pass: find out which is wrong.

Vitest for units. Set the clock and time zone in the test, never the real ones.

## Browser checks

Playwright with **real Chrome** (`channel: 'chrome'`) on the **production build**. Working examples: `ai_vault/` and `pdf/` (Playwright tests), `notes/e2e/check.mjs` (one small script).

Every app checks:

1. It opens with no console errors and no failed requests, and makes **no request to another site**.
2. The main job, start to finish, and it's still there after a reload.
3. Light, dark, each extra theme, all with and without high contrast: axe finds nothing, also with Settings, a menu and a dialog open.
4. 1440, 1280, 1100, 900, 768, 390, 320: no sideways scrolling, header items don't overlap, and **every header button is inside the screen**. A header that hides its overflow doesn't scroll sideways: Markdown's Settings and Help were unreachable on phones, and no check noticed.
5. By keyboard alone: reach and use everything, focus is visible, Escape closes the top thing and focus returns.
6. Delete and Undo. Back up and restore. Two tabs.
7. Offline: reload without a network.
8. An upgrade: start with the previous version's data and open the new build.
9. Reduced motion: everything visible at once.

Then **look at the screenshots**. A test can't see that something is ugly.

Keep it quick: about a minute for each script. Run independent parts at the same time, at most five pages at once, or the machine slows down and tests fail for no reason. Wait for a thing to appear, not for a fixed time, and up to 10 seconds: GitHub's machine is several times slower. Before axe, wait until no animation is running.

Try new checks on slow cores before pushing: `taskpolicy -b node e2e/…`. On GitHub, print the failure as `::error title=…::…`, so the reason is on the run's page (`todos/e2e/run.mjs`). Start Chrome with `channel: 'chrome'`, never a path that exists only on a Mac.

## CI

`.github/workflows/deploy.yml` in the app's repo. The working model is `pdf/.github/workflows/`:

- Runs on push to `main`, on pull requests (without deploying) and by hand.
- **Node 24**, `npm ci`, npm cache.
- Lint → types → unit tests → build → browser tests → upload → deploy. Nothing deploys if anything fails.
- `permissions`: `contents: read`, `pages: write`, `id-token: write`. One deploy at a time.
- Use the action versions the newest app uses, the same in all apps.
- Content apps also check their content ([schedules.md](schedules.md)).

Never skip a failing check to get a release out. Never put secrets in the repo; these apps need none.

## Deploying

GitHub Pages from Actions, one repo per app, at `<name>.promptuary.in`.

**First time:** repo → Settings → Pages → Source: GitHub Actions. DNS `CNAME` to `the-stranded-alien.github.io`. `public/CNAME` holds the address. When the certificate is ready, tick **Enforce HTTPS**: without it, service workers, the clipboard and AI don't work for anyone arriving by `http://`. Only the owner can do that last step, so ask.

**Every time:**
- Next.js: `output: 'export'`, `trailingSlash: true`, `images.unoptimized`, `.nojekyll`. Vite: `base: '/'`, and `404.html` for apps with paths.
- **Old files:** Pages removes the last build's files at once, so a tab opened before the deploy fails when it needs one. Keep one build back (`markdown/scripts/keep-previous-assets.mjs`) and listen for `vite:preloadError` to show "Notes was updated." with Reload. That event also fires when code that did load throws (a PDF with a password): never call `preventDefault()` on it, and check the message with `isMissingCode` (`pdf/src/lib/pwa.ts`).
- Push only when the user asks. Never force-push. Never push an app from the root repo.
- Pull first in repos that publish themselves (`facet/`, `blogs/`).

**Going back:** revert the commit and push. Data saved by the newer version must still open, which is why formats change carefully ([data.md](data.md#changing-the-shape)).

**When an app is new, moves or changes what it does,** the hub (`website/`), `brand/tokens/tokens.json`, `PLAN.md` and [apps.md](apps.md) change too. That is a separate commit in the root repo.

## Versions and release notes

- **Every deploy that changes the app has a new version.** Minor for features and visible changes (0.2 → 0.3), patch for fixes only, major when the user says so. Scheduled content is not a release.
- One place holds the version and the notes: `src/version` or `src/lib/releases` with `APP_VERSION` and `RELEASES = [{ version, date, title?, notes }]`. `package.json` has the same number, and a test compares them.
- At most **four notes**, for the person using the app: what they can do now. "Search your notes, and undo a delete." Not "Refactored storage layer". Leave out small fixes.
- Old entries stay. `README.md` and the app's `CLAUDE.md` are updated in the same commit.

## Live check

After the deploy says it's finished:

```bash
node .claude/skills/promptuary/scripts/family-check.mjs <app> --shots <folder>
curl -s https://<app>.promptuary.in/ | grep -o 'assets/[^"]*\.js\|_next/static/chunks/[^"]*\.js' | head -3   # the new build's files?
curl -s -o /dev/null -w '%{http_code}\n' http://<app>.promptuary.in/                                       # should be 301
```

Check the new feature there in a fresh profile, and once in a profile with old data. If the site is broken, revert first, then find out why.

## Speed

| | Tools | Content |
|---|---|---|
| Largest element painted, average phone | under 2.5s | under 2s |
| Layout shift | under 0.1 | under 0.05 |
| Response to a tap or key | under 200ms | under 200ms |
| JavaScript needed to start, compressed | under 250 KB | under 150 KB |

Draw is an exception: its canvas library is large. Load heavy parts when they're first needed (charts, exporters, editors, wasm). Use `web-perf` when an app feels slow, and measure before and after. Give images a size. Long lists are virtual.

## Repo

Every app has: `README.md` (what it is, how to run it), `CLAUDE.md`, `.nvmrc` with 24, a lock file, and a `.gitignore` covering `node_modules`, build output, `.env*` and `.claude/settings.local.json`.

`CLAUDE.md` in an app is short and says only what isn't obvious: what it is and its colour, where things are, **the storage keys and database names that can't change**, commands, anything this app does differently and why, and "Follow `../CLAUDE.md` and the `promptuary` skill".

New dependencies need a reason: size, licence, last release, and whether fifty lines would do. Update them on purpose, with the checks run after.

## Known traps

- React can run a first render twice, so a `useState` initialiser that also writes (such as "this version has been seen") can answer wrongly the second time. Do it once per page load, as `isUpdate` in `tasks/src/components/TasksApp.tsx` does. One passing run doesn't show this: repeat the browser check.
- Hidden tabs run timers about once a minute. For anything timed, count to a clock time and tick from a small worker (`tasks/src/components/useTimer.ts`).
- After a reload, browsers hold sound back until the first click and then play all of it at once. Check `navigator.userActivation` first.
- Next.js writes the page's `<title>` again a moment after loading, over one set by the app. `notes/src/components/NotesApp.tsx` puts it back.
- Editors such as TipTap focus a frame late, so the first letters typed after "New" are lost. Focus the editor's element directly in a layout effect.
- A dialog that gives focus back in `useEffect` takes it from whatever opened next. Use a layout effect (`useModal` in `notes/src/components/ui.tsx`).
- ESLint doesn't notice a JSX tag that was never imported. The page goes blank. The browser check catches it.
- A hook's dependency list that names a `const` declared further down also blanks the page.
- Playwright's `fill()` makes no undo history. Type keys to test ⌘Z. In headless Chrome ⌘Z may not reach the browser's own undo.
- Typing straight after opening an editor can lose the first letter if focus comes a moment later. Wait for focus in the app, not only in the test.
- A busy machine makes checks time out. Run again with fewer pages before blaming the code, and say that you did.
- axe during an entrance animation reports false contrast problems. axe on a heading button wants the label to include the visible text.
- A service worker from another project on the same `localhost` port serves old files. Unregister it, or use another port.
- `position: fixed` inside something with a filter or transform is positioned by that element, not the window.
- OPFS can stand in for a disk folder in tests: the system file dialog can't be automated.

## Mistakes already made once

- An error boundary with a changing `key` rebuilds the view and loses what's being typed. Reset it with a prop.
- A test that fails one time in four is usually a real bug. Find it before running again. One in Todos looked like slow timing three times over; it was two bugs, undo of the wrong action and quick add taking the focus back after saving. Name the step that failed before guessing, and make the slow part slow on purpose to prove the fix.
- Never give focus after waiting for something. The person may have moved on.
- `git push` belongs after `&&`, behind the checks. A push went out with a failed check because the commands were joined by `;`.
- What an app exports must not load fonts or styles from another site either.
- A theme with its own accent must set every accent token, not just `--accent`.
- Look at every picture that ships. Icons came out torn from a script nobody checked.
- `failed += await run()` in parallel loops loses counts. Await first, then add.
