# Promptuary brand

> **The unified hub for AI skills, knowledge, and dev tools.**

Promptuary is a family of small, private, fast tools that run in the browser, plus a hub website and a newsletter. Each product stands on its own. Together they should feel like **one place**: the same logo, colours, type, icons, motion and voice everywhere.

This file is the brand source of truth. The machine-readable tokens are in [`tokens/`](tokens/). The skills in [`../.claude/skills/`](../.claude/skills/) teach agents to apply them.

---

## 1. Brand idea: one cube, many faces

### The name

**Promptuary** (from the Latin *promptuarium*) means a storehouse: a place you draw what you need from, ready to hand. That is the brand promise: your prompts, knowledge and tools, kept ready in one place. Use this line, or a shorter form of it, wherever the name needs explaining (About pages, the hub's "The idea" section, onboarding). Don't add pronunciations or the word's other historical meanings.

### The cube

The logo is an isometric cube folded around a **P**. Five coloured facets meet at one centre.

- **The cube is the hub.** It holds everything in one place, the way a *promptuary* (a storehouse, ready to hand) does.
- **Each facet is a part of the product family.** Every app is a different face of the same object, so each app gets **one facet colour** as its working accent and its own version of the cube in that colour. The prism gradient stays the same everywhere.
- **The centre is the user's own data.** Promptuary tools are private by default: nothing leaves the device unless the user sends it.

### The facets

| Facet | Logo hex | Pillar | Used by |
|---|---|---|---|
| **Violet** | `#581CF9` | **AI skills**. Also the primary brand colour | Hub website, Markdown, AI Vault, AI features in every app |
| **Amber** | `#FEAA02` | **Knowledge**: notes, docs, reading, newsletter | Notes, Newsletter, Blog, Research, Top Shelf |
| **Teal** | `#21A98D` | **Dev tools**: utilities, data, builders | Todos, PDF, Dev |
| **Coral** | `#F75153` | **Focus**: time, tasks, attention | Tasks (Pomodoro) |
| **Magenta** | `#EB2C87` | **Create**: drawing, design, media | Draw |

The tagline's three pillars (AI skills, knowledge, dev tools) are the three main facets: violet, amber and teal. Coral and magenta support them.

> AI features use **violet and the Sparkles icon in every app**, even when the app's facet is different. Users learn that "violet + sparkles = AI".

### Personality

| We are | We are not |
|---|---|
| Crafted, precise, quietly delightful | Loud, gimmicky, "AI hype" |
| Private and local-first | Account-walled or data-hungry |
| Generous: free, and tells you how | Upsell-driven |
| Developer-literate | Jargon-heavy for its own sake |

---

## 2. Logo

- **Promptuary itself** (the hub, social pages, anything about the whole family) uses the five-colour cube with the P: [`../assets/logo.svg`](../assets/logo.svg) (master), [`../assets/logo-mark.svg`](../assets/logo-mark.svg) (transparent, for screens) and [`../assets/logo.png`](../assets/logo.png).
- **Each app** uses its own mark from [`logos/`](logos/): the same cube in shades of the app's facet, with a symbol in place of the P (since 2026-12-22). They are built by [`logos/build.mjs`](logos/build.mjs), never drawn or edited by hand. The `promptuary` skill lists them and says where each file goes.
- **Clear space:** at least 25% of the mark's width on every side.
- **Minimum size:** 20px on screen (favicon 16px is allowed, as a simplified mark).
- **Lock-up:** mark plus the word **Promptuary** in Inter Display, weight 700, tracking −0.03em, coloured `--text-1`. Product lock-ups use the app's own mark and add the product name in weight 500 and `--accent-ink`: **Promptuary** Notes.
- **Do:** place it on `--surface`, `--bg-app` or a dark surface. In high contrast, use a single-colour mark (`--accent` tile with a `--surface` glyph).
- **Don't:** recolour a mark (the app marks in `logos/` are the only other versions), rotate it, add effects or drop shadows, put it on the prism gradient, stretch it, or put it on busy photos.
- The master SVG has a white background rectangle and C2PA metadata. For screens, use `logo-mark.svg`, which has neither.

---

## 3. Colour

All values live in [`tokens/promptuary.css`](tokens/promptuary.css). **Never hard-code a colour in a component.** Use `var(--token)` or the Tailwind bridge (`bg-surface`, `text-ink-2`, `border-line`, `bg-accent`).

### Rules

1. **Facet hex for fills and graphics, `-ink` for text.** Raw teal, amber and coral fail as text on white (2.9 to 3.4:1). Their `-ink` variants pass at ≥ 5:1.
2. **Text on a filled accent:** white on violet (7.1:1) and on magenta fill `#D41A75` (5.0:1). Use dark `#13111F` on coral, amber and teal (≥ 5.5:1).
3. **Text tiers:** `--text-1` for headings and body, `--text-2` for secondary text, `--text-3` for meta, and `--text-4` for the faintest labels. On tinted or selected rows, move one tier stronger.
4. **The prism gradient** (violet → magenta → coral → amber) appears **at most once per screen**: a hero word, a progress bar, a frame, or the active-tab underline. It never sits behind body text. In high contrast it collapses to solid `--accent`.
5. **Neutrals are slightly violet** (`#F4F3FA`, `#13111F`), never pure grey, so every app shares the same temperature.

### Verified contrast (WCAG 2.2 AA, 4.5:1 for text)

| Pair | Ratio |
|---|---|
| `--text-4` #625E80 on `--surface-3` #EFEDF8 | 5.29 |
| `--text-3` #57537A on `--bg-app` #F4F3FA | 6.52 |
| violet #581CF9 on white | 7.12 |
| teal-ink #0B7560 on `--surface-3` | 4.87 |
| dark `--text-4` #9893BC on `--surface-3` #262243 | 5.20 |
| dark violet-ink #9D7BFF on `--surface` #16142A | 5.75 |

Re-run the check whenever you add a colour (see the `promptuary-ui` skill for the script).

### Themes

- **Base set (every app):** Light, Dark, and **High contrast** as an independent switch that works with both.
- **Optional extras** (an app may add them, as Markdown does): Sepia, Nord, Solarized and others. Each must override the **full** token set and pass the same contrast checks.
- Theme classes go on `<html>`: `.dark`, `.high-contrast`, plus `data-facet="…"`.

---

## 4. Typography

| Role | Font | Settings |
|---|---|---|
| Display (hero, H1) | **Inter Display**, falling back to Inter | 700–800, tracking −0.035em, line height 1.05–1.1 |
| Headings (H2–H4) | Inter | 600–700, tracking −0.02em |
| UI and body | Inter | 400/500, 14px for app UI, 16–18px for reading and marketing, line height 1.6 |
| Code, kbd, numbers in tables | **JetBrains Mono** | 13px; `font-variant-numeric: tabular-nums` for counters |
| Eyebrows and micro tags | Inter | 600, 11–12px, UPPERCASE, tracking 0.08em, **never fainter than `--text-3`** |

**First exception, the Newsletter** (agreed 2026-12-22): stories, titles and long text there use a reading font, Newsreader by default, and readers can choose another in Settings. Controls and labels stay in Inter. **AI Frameworks** starts in Inter and JetBrains Mono, and readers can choose other fonts for the lessons and code (agreed 2026-12-23).

Load fonts self-hosted (`@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, or `next/font`), so nothing calls Google at runtime. That keeps the privacy promise.

Scale: 11 · 12 · 13 · 14 · 16 · 20 · 24 · 32 · 44 · 60 · 76.

---

## 5. Shape, space, elevation

- **4px grid.** Spacing tokens `--space-1` to `--space-24`.
- **Radius:** 6 (chips, kbd), 8 (inputs, small buttons), 12 (cards, menus, toasts), 18 (panels, dialogs), 28 (hero cards, bento tiles, slides), 999 (pills, icon-button hovers).
- **Elevation:** `--shadow-sm` for resting cards, `--shadow-md` for hover and popovers, `--shadow-lg` for dialogs, `--shadow-xl` for hero mockups. Shadows are tinted violet, never black, in light mode.
- **Controls:** dropdowns, date pickers, checkboxes and sliders are ours, never the browser's default look (`brand/templates/pickers/`).
- **Density:** app UIs support `data-density="comfortable|compact"`.

---

## 6. Visual style (chosen from uistyleguide.com)

We picked styles from <https://uistyleguide.com> by product type. Its guidance applies to all of them: choose the style for the product, check accessibility early, keep visible focus states, label icon-only controls, and respect reduced motion and reduced transparency.

| Surface | Style | Notes |
|---|---|---|
| **Apps (tools)** | **Minimal / flat SaaS** with soft depth | Calm surfaces, 1px lines, a single accent. Content first. No decorative backgrounds inside working areas. |
| **Marketing, hub, landing pages** | **Bento grid** + **soft glassmorphism** accents + **aurora / mesh** hero background | Glass only on floating chrome (nav, badges) over colourful backgrounds, always with the `prefers-reduced-transparency` fallback built into `.pr-glass`. |
| **Dashboards and analytics** | **BI / data-dense clean** | ECharts with the Promptuary theme. Numbers in tabular mono. Max 5 series per chart. |
| **Newsletter / email** | **Editorial minimal** | Single column, 600px, system fonts, one prism rule, no background images. |

**Hub site looks.** promptuary.in lets visitors switch between three looks (`<html data-style="glass | retro | brutal">`, each with light and dark): **Brutal** (the default: neubrutalism with 3px ink lines, flat facet fills, hard offset shadows), **Glass** (glassmorphism over the facet aurora) and **Retro** (retro-futurism: neon horizon, grid floor, mono labels). The site opens in light mode; dark is the visitor's choice. They are a hub-site feature and live in `website/styles/site.css`. Every look uses the same tokens, logo, icons and copy, and drops its decoration under high contrast, reduced motion and reduced transparency.

**Avoid:** neumorphism (fails contrast), brutalism and neubrutalism outside the hub's Brutal look and the courses' Bold look, which readers choose in Settings (agreed 2026-12-23: the default there is Calm), skeuomorphism, heavy 3D on work surfaces, and dark-pattern urgency UI.

---

## 7. Iconography

- **Library: IconPark** (<https://iconpark.oceanengine.com/home>, package `@icon-park/react`, Apache-2.0). It is the only icon set for new work. Browse and search icons on the IconPark site, then import them by their React name.
- Always go through the wrapper ([`templates/icons.jsx`](templates/icons.jsx)). Components never import `@icon-park/react` directly.
- **Size picks the style:** 16px and up are multi-colour; smaller icons are two-tone on light themes and filled on dark ones. All slot colours come from tokens, so icons follow the theme and facet.
- **The same action uses the same icon everywhere**, in every app: Sparkles (`Magic`) for AI, Lock for "private / on-device", Trash (`Delete`) for delete, SettingTwo for settings.
- Icons are `aria-hidden`. The button carries the `aria-label`, and a tooltip with the same wording.
- Components pasted from React Bits or Kokonut UI often bring lucide icons, so swap them for wrapper icons when you adapt the component.

---

## 8. Motion

- **Library: anime.js v4** for anything beyond a CSS transition. Presets are in [`tokens/motion.js`](tokens/motion.js).
- **Durations:** feedback 120–200ms, entrances ≤ 320ms, marketing hero moments ≤ 900ms.
- **Easing:** `outExpo` / `cubic-bezier(.22,1,.36,1)` for entrances, a spring for small "pop" confirmations.
- **Character:** things *settle into place*: fade plus a 12px rise, stagger 40ms. Nothing bounces endlessly, and nothing spins for decoration.
- **Always** respect `prefers-reduced-motion`: presets apply the final state instantly, and the CSS tokens drop to 0ms.
- React Bits effects (3D galleries, tilted cards, pixel transitions, text effects) are for **marketing pages and empty states**, never for working surfaces.

---

## 9. Voice and UI copy

- **Plain words and sentence case:** "Delete permanently…", "Keep mine", "Export as PDF".
- **Say what happened and how to undo it.** "“plan.md” was deleted. Undo"
- **Errors explain the cause and the next step.** "Your browser can't save to folders. Use desktop Chrome or Edge, or export a backup instead."
- **Say "private" plainly.** "Runs on your device. Nothing is uploaded."
- Use an ellipsis (…) only when an action opens another step.
- No hype words: *revolutionary*, *supercharge*, *unleash*, *magic*. Say what it does.
- Product names are **Promptuary + noun**: Promptuary Notes, Promptuary Draw. Within the app, the noun alone is fine.
- **The browser tab shows only the app's name:** `Notes`, or `Trip to the coast · Notes`. Never “Promptuary Notes” and never “app”. Install names and link previews, which appear away from the site, use Promptuary + noun.
- Taglines and headlines are short, concrete and verb-led. "Write, preview and present Markdown, entirely in your browser."

---

## 10. Product map

| Folder | Product | Facet | Domain | Stack today |
|---|---|---|---|---|
| `website/` (in the root repo) | Promptuary hub site | violet | promptuary.in | Static HTML + CSS, no build (Glass / Retro / Brutal looks) |
| `markdown/` | Markdown (reader and editor) | violet | markdown.promptuary.in | React 19 + Vite PWA |
| `ai_vault/` | AI Vault (prompts, skills, commands, workflows, evals) | violet | vault.promptuary.in | Next.js 16 static export |
| `draw/` | Draw (diagrams) | magenta | draw.promptuary.in | Next.js 16 + Excalidraw |
| `todos/` | Todos | teal | todos.promptuary.in | React 19 + Vite PWA |
| `pdf/` | PDF (PDF, image and document tools) | teal | pdf.promptuary.in | React 19 + Vite PWA |
| `dev/` | Dev (developer tools: JSON, tokens, regex, hashes and more) | teal | dev.promptuary.in | React 19 + Vite PWA |
| `tasks/` | Tasks (focus timer) | coral | tasks.promptuary.in | Next.js 15 static export |
| `notes/` | Notes | amber | notes.promptuary.in | Next.js 16 static export |
| `facet/` | Newsletter (editions, reading list, composer) | amber | news.promptuary.in | Next.js 16 static export |
| `blogs/` | Blog (technical posts) | amber | blogs.promptuary.in | React 19 + Vite, prerendered |
| `research/` | Research (papers explained in plain words) | amber | research.promptuary.in | React 19 + Vite, prerendered |
| `top-shelf/` | Top Shelf (AI topics ranked by buzz, every day) | amber | top.promptuary.in | React 19 + Vite, prerendered |
| `ai-frame/` | AI Frameworks (part of Learn: Pydantic AI, LangChain, LangGraph, Temporal) | amber | ai-frameworks.promptuary.in | Static HTML + JS modules, no build; optional local FastAPI backend |
| `ai/` | AI (a course on AI and data science) | amber | ai.promptuary.in | Static HTML + JS modules, built from Markdown by a small script |
| `learn/` | Learn (a course on software engineering, from programming to system design) | amber | learn.promptuary.in | Static HTML + JS modules, the same engine as AI |

All apps use IconPark. The same list for scripts is `apps` in [`tokens/tokens.json`](tokens/tokens.json). One repo per app, at `<app>.promptuary.in`. Browser data doesn't follow a change of address, so a move needs a backup and restore notice on the old one.
