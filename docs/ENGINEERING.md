# Promptuary engineering standards

These are the defaults for **every** Promptuary app. They are distilled from [`markdown/Guidelines.md`](../markdown/Guidelines.md), the full, battle-tested reference written while building Markdown. What every app must have, and how to bring one up to it, is the [`promptuary`](../.claude/skills/promptuary/SKILL.md) skill. When this file is short on detail, that one is the deeper source.

## 1. Principles

- **Private by default.** Runs and stores data in the browser. Nothing is uploaded unless the user sends it, and the UI says so ("Runs on your device").
- **Never lose user data.** Every destructive action is undoable (toast Undo), recorded in history, or both. Closing is never deleting. Sync never overwrites silently.
- **Works everywhere, better in Chromium.** Feature-detect each capability (File System Access, on-device AI, View Transitions, `FileSystemObserver`) and degrade gracefully.
- **Offline-first PWA.** Installable, works offline, versioned service worker.
- **One design system.** Tokens, icons, hovers, tooltips and copy follow `brand/`. No app-local colour inventions.
- **Verified, not assumed.** Every change is checked in real Chrome, in light, dark and high contrast, before it ships.

## 2. Default stack for new apps

| Concern | Choice |
|---|---|
| Tool apps (client-only) | **React 19 + Vite** PWA |
| Content and marketing sites (hub, blog, newsletter archive) | **Next.js (App Router), static export** |
| Language | TypeScript for new apps |
| CSS | **Tailwind v4** + `brand/tokens/promptuary.css` + `tailwind-theme.css` |
| Components | Own primitives + shadcn-registry pastes (React Bits, Kokonut UI, Watermelon UI), adapted to tokens |
| Icons | **IconPark** (<https://iconpark.oceanengine.com/home>), via the `icons` wrapper only |
| Charts | **Apache ECharts** with the Promptuary theme |
| Motion | CSS transitions + **anime.js v4** presets |
| Fonts | Self-hosted Inter, Inter Display and JetBrains Mono (`@fontsource-variable/*` or `next/font/local`) |
| Unit tests | Vitest + jsdom + Testing Library |
| Browser tests | Playwright driving **real Chrome**, plus `axe-core` |
| Lint | ESLint 9 flat config, `react-hooks` v7 |
| Deploy | GitHub Pages via GitHub Actions on push to `main`, custom domain via `public/CNAME` |
| Heavy libraries | Lazy-loaded and code-split (ECharts, WebGL backgrounds, exporters). Export-only libraries are not precached |

Scripts every app has: `dev`, `build`, `lint`, `test`, `preview`, and `test:browser` once it exists.

## 3. Components and interaction

- **Icon buttons:** a round hover (`--icon-hover-bg`, radius 999px) inside a square hit area of 32px or more. Hover never changes the shape. Danger buttons use `data-danger`.
- **Every icon-only button** gets an `aria-label` **and** a tooltip with the same words. Never use the native `title` attribute.
- **Tooltips:** a CSS `data-tooltip` for normal buttons, and a portal tooltip for anything inside scrolling strips (so it's never clipped). Hide the tooltip while its menu is open.
- **Menus:** `role="menu"` / `menuitem`, arrow keys, Escape returns focus, clicking outside closes, clamped to the viewport.
- **Dialogs:** `role="dialog" aria-modal="true" aria-labelledby`. Close on backdrop mouse-down and on Escape. Focus once on open.
- **Never use `alert` / `confirm` / `prompt`.** Use a toast (`role="status"`) with an optional Undo action, `askConfirm()` (danger focuses Cancel), and `askText()`.
- **Command palette** on ⌘/Ctrl+K and a **shortcuts sheet** on `?` in every app.
- **Empty states:** one shared component (icon, title, one helpful sentence, primary action).
- **Settings dialog:** side navigation with Workspace, Appearance, Features, Storage, App, Versions and About, in that order. Toggles are `role="switch"` with a one-line description.
- **Shared controls:** when a setting appears in Settings and inside its feature, use the same component for both.

## 4. Layout, responsiveness, motion

- Header: a three-column grid (`auto | minmax(0,1fr) | auto`). Check 1280, 1100, 900 and 390px for overlap.
- No horizontal page scroll at 390px. Menus and dialogs stay inside the viewport at every width.
- Motion ≤ 320ms in apps. Everything respects `prefers-reduced-motion` (smooth scroll, view transitions, anime.js presets, WebGL backgrounds).
- Theme switches use the View Transitions API when available and motion isn't reduced.

## 5. Accessibility

- Target **zero axe violations** in every view, in light, dark and high contrast.
- Real `<button>`s. Never nest interactive elements.
- Landmarks: `header`, `main`, `nav`, `aside` with labels. `aria-pressed` on toggles, `aria-current` on navigation, `aria-live="polite"` on toasts and counters.
- Contrast traps: meta text on tinted rows, `kbd` hints, UPPERCASE micro-tags, code language labels, and text over React Bits backgrounds.
- Disabled controls are exempt from contrast. Wait for entrance animations (about 400ms) before running axe.

## 6. Storage and data

| Data | Store |
|---|---|
| Documents and workspace state | IndexedDB (debounced writes) |
| Version history | IndexedDB, about 30 snapshots per item |
| Small preferences (theme, density, facet overrides) | `localStorage`, key prefix `<app>-…`, every access in `try/catch` |
| Cross-tab sync | `BroadcastChannel` |

- Backups are one `.zip` with a manifest, validated on restore.
- Request `navigator.storage.persist()` from Settings → Storage and show `estimate()`.
- Disk files: `showOpenFilePicker` / `showDirectoryPicker` with fallbacks. Keep handles in IndexedDB. Detect outside changes. Never overwrite silently.

## 7. On-device AI

- Chrome built-in APIs (`Summarizer`, `Writer`, `Rewriter`, `Translator`, `LanguageDetector`, `Proofreader`, `LanguageModel`). Feature-detect, call `availability()`, show download progress, and make it abortable.
- **Always have a non-AI fallback.** One switch hides every AI feature (Settings → Features).
- AI buttons use the **Sparkles** icon and the **violet** facet in every app, and say "on your device".

## 8. Testing and verification

**Before every commit:** `eslint .` reports nothing, `vitest run` passes, `npm run build` succeeds, and the browser checks pass against the **production build** (`vite preview` / static export), not the dev server.

Browser checks (Playwright + real Chrome):
1. Every view in light, dark and high contrast. No console errors, no icon placeholder colours, no horizontal scroll. A full axe run.
2. Every menu and dialog opens, stays on screen (near both edges) and closes with Escape.
3. Header overlap at 1280, 1100, 900 and 390px.
4. The changed feature, end to end. Persistence across reloads.
5. Take screenshots and **look at them**.

Pitfalls: `innerText` applies `text-transform`; `fill()` doesn't build undo history; hidden-on-hover actions need a hover first; unregister the service worker in dev.

## 9. Releases

- Every push to `main` deploys. **Version every deployment:** in the same commit, bump the minor version (1.3 → 1.4) and add a release-notes entry (date, at most 4 meaningful points) shown in Settings → Versions. Major bumps only when asked.
- Update in-app Help and the shortcuts sheet for every new or changed feature.
- A failing lint, build, test or browser check blocks the push until it's fixed and rerun.

## 10. Working agreement (for agents)

- Implement → lint and build → verify the production bundle in real Chrome → run tests → commit and push **only when asked**.
- Don't make changes nobody asked for. List spotted problems as suggestions.
- **Don't edit one app's folder while working on another**, and don't edit the shared `brand/` from an app task without saying so. Brand changes ripple to every app.
- Pre-existing bugs found during verification get fixed or reported, never hidden.
