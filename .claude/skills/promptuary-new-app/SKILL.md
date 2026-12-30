---
name: promptuary-new-app
description: Scaffold a new Promptuary project (a tool app, the hub website, a newsletter app or any new folder under the Promptuary root) with the shared stack, tokens, icons, fonts, theming, PWA, tests, CLAUDE.md and deploy workflow, so it matches every other Promptuary app from day one. Use when creating a new app, site or tool folder in the Promptuary root.
---

# New Promptuary app

The finished app must meet levels 1 and 2 of the `promptuary` skill, so read that first.

Work only inside the new folder. Never edit sibling app folders while scaffolding.

## 1. Decide

| Question | Default |
|---|---|
| Kind | **Tool app** → React 19 + Vite + TS PWA. **Content or marketing site** → Next.js App Router, `output: 'export'`. |
| Facet | From `brand/BRAND.md` §10 or the pillar: AI = violet, Knowledge = amber, Dev tools = teal, Focus = coral, Create = magenta. Add it to the table there and to `brand/tokens/tokens.json` → `apps`. |
| Name | Promptuary + noun. Folder is lowercase noun (`website`, `newsletter`, `prompts`). |
| Domain | `<noun>.promptuary.in`: its own repo, a `public/CNAME`, and a DNS `CNAME` record pointing to `the-stranded-alien.github.io`. |

## 2. Scaffold

```bash
# tool app
npm create vite@latest <noun> -- --template react-ts
# site
npx create-next-app@latest <noun> --ts --app --tailwind --eslint --src-dir --no-turbopack
cd <noun>
npm i @icon-park/react animejs @fontsource-variable/inter @fontsource-variable/jetbrains-mono
npm i -D tailwindcss @tailwindcss/vite vitest jsdom @testing-library/react @testing-library/jest-dom playwright-core axe-core
# add later as needed: echarts (lazy-loaded)
```

## 3. Wire the brand

1. Copy from the root:
   - `brand/tokens/promptuary.css` and `tailwind-theme.css` → `src/styles/`
   - `brand/tokens/motion.js` → `src/lib/motion.ts` (add types)
   - `brand/tokens/echarts-theme.js` → `src/lib/` (if charts are used)
   - `brand/templates/icons.jsx` → `src/icons.tsx`
   - `brand/templates/pickers/` → `src/components/` (dropdown and date picker; its CSS goes into the main CSS)
   - `brand/templates/components.json` → `./components.json`
   - the app's logo: add it to `brand/logos/build.mjs`, run that with `--png`, and copy the files as the `promptuary` skill says (`references/look.md`)
2. In the main CSS: the import order from the `promptuary-ui` skill, plus the fonts import.
3. `<html lang="en" data-facet="<facet>">`. Add a theme provider that toggles `.dark` and `.high-contrast` on `<html>`. Persist the theme to `localStorage` under `<noun>-theme`, follow the system theme by default, and use View Transitions on switch.
4. App shell: a three-column header grid (logo lock-up | content | actions: search ⌘K, theme, settings, help), then `main`.
5. Shared primitives first: Button, IconButton (round hover + tooltip), Menu, Dialog, `askConfirm` / `askText`, Toast with Undo, EmptyState, CommandPalette, ShortcutsSheet, SettingsDialog (Workspace / Appearance / Features / Storage / App / Versions / About).
6. `src/version.ts`: `APP_VERSION = '0.1'` and `RELEASES = [{ version, date, notes: [] }]`, shown in Settings.

## 4. PWA and deploy

- `public/manifest.webmanifest` (`name` "Promptuary <Noun>", `short_name` "<Noun>", theme_color is the facet hex, background `#F4F3FA`, icons 192/512/maskable), and a versioned service worker that precaches the shell. Unregister the service worker in dev.
- `public/CNAME` with the domain.
- `.github/workflows/deploy.yml`: on push to `main`, `npm ci` → `lint` → `test` → `build` → (browser smoke) → deploy to GitHub Pages.
- `git init` inside the app folder (each app is its own repo, like the existing ones).

## 5. App CLAUDE.md

Create `<noun>/CLAUDE.md` with these sections:
- what the app is and its facet;
- commands;
- architecture;
- "Follow the Promptuary root CLAUDE.md, `brand/BRAND.md` and `docs/ENGINEERING.md`. Use the promptuary-* skills."

## 6. Verify before the first commit

`npm run lint && npm test && npm run build`. Then preview the production build in real Chrome and check: light, dark and high contrast; 390px with no horizontal scroll; axe shows zero violations; no icon slot colours left; no console errors. Use the `promptuary-ship` skill for the full checklist. Commit or push only when the user asks.

## Pair with

`shadcn` (init with our `components.json`), `tailwind-design-system`, `vercel-react-best-practices`, and `webapp-testing` for the first smoke test. Promptuary rules win on any conflict (see `docs/SKILLS.md`).
