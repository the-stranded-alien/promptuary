---
name: promptuary-ui
description: Build or restyle UI in any Promptuary app so it matches the shared design system. Covers tokens and themes (light, dark, high contrast, facets), the Tailwind v4 bridge, IconPark icons via the wrapper, buttons, menus, dialogs, tooltips, toasts, empty states, and pasting components from Kokonut UI, React Bits or Watermelon UI and adapting them to the brand. Use for any component, page, CSS or visual change, and when auditing an app for brand consistency.
---

# Promptuary UI

Read the Promptuary root files first (from an app folder, the root is `../`):
- `brand/BRAND.md`: the brand.
- `brand/tokens/promptuary.css` and `brand/tokens/tailwind-theme.css`: the tokens.
- `docs/UI-LIBRARIES.md`: which library to use and how.
- `docs/ENGINEERING.md`: interaction and accessibility standards.

## Set up an app (one time)

1. Copy `brand/tokens/promptuary.css` and `tailwind-theme.css` into the app (e.g. `src/styles/`). **Copy, don't symlink**, so each app builds and deploys on its own. Note the copy date at the top. Later brand changes are re-copied deliberately.
2. In the main CSS:
   ```css
   @import "./styles/promptuary.css";
   @import "tailwindcss";
   @import "./styles/tailwind-theme.css";
   @custom-variant dark (&:where(.dark, .dark *));
   ```
3. `<html lang="en" data-facet="teal">` (the app's facet from `brand/BRAND.md` §10). Add the theme classes `.dark` and `.high-contrast` to `<html>`.
4. Copy `brand/templates/icons.jsx` to `src/icons.jsx` (or `.tsx`) and `npm i @icon-park/react`.
5. Copy `brand/templates/components.json` to the app root to enable the `@react-bits` and `@kokonutui` registries. Fix `tailwind.css` and `tsx` for the app.
6. Self-host the fonts: `npm i @fontsource-variable/inter @fontsource-variable/jetbrains-mono`.

## Building components

- **Tokens only.** `bg-surface`, `text-ink-2`, `border-line`, `bg-accent text-on-accent`, `text-accent-ink`, `rounded-card`, `shadow-card`, or `var(--token)` in CSS. Never a hex, `bg-zinc-*` or `text-gray-*`.
- **Text tiers:** ink-1 for headings and body, ink-2 for secondary, ink-3 for meta, ink-4 for the faintest. On tinted or selected rows, go one tier stronger.
- **Buttons:** primary = `bg-accent text-on-accent` with radius 8 and height 32–36 (40–48 on marketing). Secondary = `bg-surface border border-line text-ink-1`. Ghost = transparent with a `--icon-hover-bg` hover. Danger uses `--danger`.
- **Icon buttons:** the `.pr-icon-btn` class. Round hover, 32px or larger hit area, `aria-label` + `data-tooltip` with the same words.
- **Cards:** `bg-surface border border-line rounded-card shadow-sm`, hover `shadow-md`. Hero and bento tiles: radius 28.
- **Focus:** `:focus-visible` is a 2px accent outline, offset 2px. Never remove it.
- **No `alert`/`confirm`/`prompt`.** Use a toast with Undo, `askConfirm()` or `askText()`.
- **Dropdowns, date pickers and every other control are ours, never the browser's.** No `<select>`, `<datalist>` or `<input type="date | time | month | week | datetime-local | color">`: their arrow, list and calendar can't follow our themes. Copy `brand/templates/pickers/` (`Select.tsx`, `DayPicker.tsx`, `usePanel.ts`, and `pickers.css` into the app's CSS). Rules for any control that opens something:
  - The arrow is `ChevronDown` from the icons wrapper, inside the button, with the same 12px to the edge as the text on the other side. It turns when open.
  - The list has our surface, border, radius 12 and shadow, a highlight on the row you are on, and a check on the chosen one. Long lists get group headings.
  - It opens where there is room, stays on screen at 320px, and closes on Escape, on a choice and on a click elsewhere. Focus returns to the button.
  - Arrows, Home, End, Enter and typing the first letters work. A visible label, or `hideLabel` when the place makes it clear.
  - Checkboxes, radios, sliders and file buttons may be native underneath, but are styled: never the browser's default look.
  - **Look at a screenshot of it open**, in light, dark and high contrast, at 1280 and 390. A closed control that looks right says nothing about the open one.
- **Menus, dialogs, palette, tooltips:** follow `docs/ENGINEERING.md` §3 (ARIA roles, Escape, viewport clamping).
- **Glass** (`.pr-glass`) only on floating chrome over colourful backgrounds. It has a built-in `prefers-reduced-transparency` fallback.

## Icons: IconPark only

- Source: **<https://iconpark.oceanengine.com/home>**. Search there, and use the PascalCase React name from `@icon-park/react` (`setting-two` → `SettingTwo`).
- Add each new icon to the app's `icons` wrapper with a generic export name. Components import from `@/icons`, **never** from `@icon-park/react` or `lucide-react`.
- 16px and up render multi-colour; smaller icons are two-tone on light themes and filled on dark ones. Colours come from `--ip-*` tokens.
- Fixed meanings across apps: Sparkles (`Magic`) = AI, Lock = private / on-device, Delete = delete, SettingTwo = settings, Undo/Redo, Search, Help.

## Pasting from Kokonut UI, React Bits or Watermelon UI

```bash
npx shadcn@latest add @kokonutui/gradient-button
npx shadcn@latest add @react-bits/TiltedCard-TS-TW
# Watermelon: copy the exact command from the block's page on ui.watermelon.sh
```
Then **always** adapt it:
1. Replace palette classes and hex with tokens (shadcn names such as `bg-primary` and `text-muted-foreground` already map to ours).
2. Swap lucide icons for `@/icons`.
3. Bring motion within brand durations and guard it with reduced motion.
4. Check accessibility: buttons, labels, focus, 4.5:1 contrast.
5. Check it in light, dark and high contrast.
6. Keep the credit comment, and add it to `THIRD_PARTY_NOTICES.md` if the app has one.

Placement: React Bits effects go on marketing pages, empty states and onboarding only, never on work surfaces.

## Checks

- **Contrast:** `node <root>/.claude/skills/promptuary-ui/scripts/contrast.mjs '#57537A' '#EFEDF8'` prints the ratio. It must be ≥ 4.5 for text and ≥ 3 for UI boundaries and large text.
- **Brand audit:** `node <root>/.claude/skills/promptuary-ui/scripts/brand-audit.mjs <app>/src` lists hard-coded colours, direct icon-library imports, native dialogs, browser dropdowns and date pickers, and `title=` tooltips. Fix them or report them.
- In the browser: scan for unmapped IconPark slot colours (`rgb(10, 11, 1–4)`), run axe in each theme, and check 390px for horizontal scroll.

## Pair with

`shadcn` (CLI, registries, composition), `tailwind-design-system` (v4 tokens, variants), `vercel-composition-patterns` (component APIs), `vercel-react-best-practices` (performance), `emil-design-eng` (polish details), `pick-ui-library` (only when docs/UI-LIBRARIES.md has nothing that fits), and `web-design-guidelines` to review the result. Promptuary rules win on any conflict (see `docs/SKILLS.md`).
