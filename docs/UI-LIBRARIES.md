# Promptuary UI library playbook

Which outside library to reach for, how to install it, and how to make what it gives you look like Promptuary. Use them **wherever they fit**. The rule is: *borrow the behaviour, keep our tokens.*

| Need | Use | Where |
|---|---|---|
| Icons | **IconPark**, through our wrapper | Everywhere |
| Landing-page sections (hero, features, pricing, FAQ, footer, navbar, auth) | **Watermelon UI** blocks | Hub site, product landing pages |
| Cards and buttons with personality | **Kokonut UI** | Marketing, settings, empty states, dashboards |
| 3D galleries, tilt cards, pixel/particle effects, text effects, animated backgrounds | **React Bits** | Marketing heroes, about pages, empty states |
| Charts of any kind | **Apache ECharts** with the Promptuary theme | Dashboards, stats, analytics, newsletter stats |
| Custom motion, timelines, scroll reveals, counters | **anime.js v4** with our presets | Everywhere (sparingly in apps) |
| Visual style direction | **uistyleguide.com** | Before designing a new surface |

All of React Bits, Kokonut UI and Watermelon UI ship **source code into your repo** (shadcn-registry style). You own the code once it's pasted, so adapt it.

---

## Making copied components on-brand (do this every time)

1. **Colours:** replace hard-coded hex values and Tailwind palette classes (`bg-zinc-900`, `text-neutral-500`, `from-purple-500`) with tokens: `bg-surface`, `text-ink-3`, `bg-accent`, or `var(--pr-prism)`. Our `promptuary.css` defines the shadcn names (`--background`, `--primary`, `--muted-foreground`, `--card`, `--border`, `--ring`, `--chart-1…5`), so shadcn-style classes already follow the theme.
2. **Icons:** swap `lucide-react` imports for the IconPark wrapper (`@/icons`).
3. **Radius, shadows and fonts:** use the token scale (`rounded-card`, `shadow-card`, `font-display`).
4. **Motion:** keep each animation ≤ the brand durations and make it respect reduced motion. If the component animates with `motion`/`framer-motion` or GSAP, that's fine to keep, but guard it with `useReducedMotion()` or `matchMedia`.
5. **Accessibility:** real `<button>`s, `aria-label` on icon-only controls, visible `:focus-visible`, no text on busy backgrounds under 4.5:1.
6. **Licence:** keep the source credit comment at the top of the file. Note the component in the app's `THIRD_PARTY_NOTICES.md` if one exists.
7. **Dark and high contrast:** look at it in both before you ship.

---

## IconPark: <https://iconpark.oceanengine.com/home>

- Package: `npm i @icon-park/react` (Apache-2.0). More than 2,000 icons, each in outline, filled, two-tone and multi-colour styles.
- **Find icons on the IconPark site.** Search there, then use the PascalCase name in the wrapper. The site name `setting-two` becomes `SettingTwo`, and `chart-histogram` becomes `ChartHistogram`.
- Add each new icon to the app's wrapper (template: [`brand/templates/icons.jsx`](../brand/templates/icons.jsx)) and export it under a **stable, generic name** (`Settings`, not `SettingTwo`).
- Never import `@icon-park/react` in a component. Never mix in a second icon set.
- Slot colours (`#0a0b01…04`) map to tokens in `promptuary.css`. After adding icons, check in the browser that no element still has the computed colour `rgb(10, 11, 1–4)`.
- Watch the wrapper span (`<span class="i-icon …">`). Selectors like `.x > span` will match it, so exclude it with `:not(.i-icon)`.

## Watermelon UI: <https://ui.watermelon.sh>

- Open-source React and Tailwind library: **animated components, blocks** (hero sections, pricing, footers, navbars, login pages and more), **dashboards** and **templates**. The free collections are MIT, with no sign-up.
- Install: with the shadcn CLI. Each block's page shows its exact `npx shadcn@latest add …` command. Copy it from there; don't guess the URL.
- Agents can browse it through its MCP server: `claude mcp add --transport http watermelon https://mcp.watermelon.sh/mcp`. Its `llms.txt` is at <https://ui.watermelon.sh/llms.txt>.
- **Use for:** the hub site and every product landing page. Compose a page from blocks: navbar → hero → logo strip or "works offline" proof → bento features → product screenshot → pricing ("Free") → FAQ → footer.

## Kokonut UI: <https://kokonutui.com>

- More than 100 React 19 + Tailwind v4 components on shadcn's architecture. Free and open source.
- Registry in `components.json` (already in [`brand/templates/components.json`](../brand/templates/components.json)):
  `"@kokonutui": "https://kokonutui.com/r/{name}.json"`
- Install: `npx shadcn@latest add @kokonutui/particle-button`. Utilities first, once: `npx shadcn@latest add https://kokonutui.com/r/utils.json`.
- **Buttons:** Particle Button, Gradient Button, Magnet Button (`attract-button`), Hold Button (use it for destructive confirms), Command Button, Switch Button, Slide Text Button, Slide to Confirm, Save Button, Undo Button.
- **Cards:** Flick Card (`card-flip`), Throw Deck (`card-stack`), Widget Grid (`bento-grid`), Momentum Rail (`carousel-cards`), Notification Stack, Metric Card, Uptime Card, Spending Ring, Liquid Gauge, Activity Terrain, Account Card, Lightbox Grid.
- **Use for:** marketing CTAs (Gradient or Particle Button as the *one* hero CTA), bento feature grids, dashboard KPI cards, and a Hold Button for "Delete permanently". Skip "Pro" items unless they have been bought.

## React Bits: <https://reactbits.dev>

- More than 100 animated React components in categories Text Animations, Animations, Components, Backgrounds. Each comes in 4 variants (JS or TS, CSS or Tailwind). Source: github.com/DavidHDev/react-bits.
- Install (pick the **TS-TW** variant for Tailwind apps, **JS-TW** for JS apps):
  `npx shadcn@latest add @react-bits/SplitText-TS-TW`
  Registry entry: `"@react-bits": "https://reactbits.dev/r/{name}.json"`. Or copy a component from its Code tab.
- **Good fits:**
  - *Text:* Split Text, Blur Text, Shiny Text, Gradient Text (pass the prism colours), Rotating Text for hero headlines.
  - *Components:* Tilted Card, Dome Gallery, Circular Gallery and Flowing Menu for product galleries; Spotlight Card and Magic Bento for feature grids; Dock for app switchers.
  - *Backgrounds:* Aurora, Particles, Iridescence, Silk, Dither and pixel effects for hero sections only, coloured with facet hex values.
  - *Animations:* Pixel Transition, Click Spark, Magnet, Animated Content and Fade Content.
- Many backgrounds use WebGL (`ogl`, `three`) and are heavy. **Lazy-load them**, pause them when off-screen, render a static gradient fallback under reduced motion, and keep them out of service-worker precaches.
- Never put a React Bits effect on a working surface (editor, canvas, list). Marketing, empty states, About and onboarding only.

## Apache ECharts: <https://echarts.apache.org>

- Apache-2.0, version 6.x. `npm i echarts`. Covers line, bar, pie and donut, scatter, heatmap, treemap, sunburst, sankey, graph, radar, gauge, funnel, calendar, candlestick, boxplot, parallel, themeRiver, map and custom series.
- **Always** register and use the brand theme ([`brand/tokens/echarts-theme.js`](../brand/tokens/echarts-theme.js)): `promptuary` / `promptuary-dark`.
- Import modularly so the bundle stays small (`echarts/core` + only the charts and components you use), and lazy-load the chart module.
- React: a small `useECharts(ref, option, theme)` hook. `init` in `useEffect`, a `ResizeObserver` to call `resize()`, re-`init` on theme change, and `dispose()` on unmount. The `promptuary-charts` skill has the snippet.
- Renderer `svg` for under about 1k points (crisper, better for export). Use `canvas` for big data.
- Accessibility: `aria: { enabled: true }`. Every chart needs a text title and a one-line takeaway next to it, and a table fallback ("View as table") for key dashboards.

## anime.js v4: <https://animejs.com>

- `npm i animejs`. ESM named imports: `import { animate, stagger, createTimeline, createScope, onScroll, splitText } from 'animejs'`. Subpath imports work too (`animejs/animation`, `animejs/text`, `animejs/utils`).
- Use our presets in [`brand/tokens/motion.js`](../brand/tokens/motion.js): `enter`, `staggerIn`, `pop`, `revealOnScroll`, `countUp`.
- React: create animations inside `createScope({ root })` in a `useEffect`, and call `scope.revert()` in the cleanup.
- Prefer a CSS transition for simple hover and focus states. Use anime.js for sequences, staggers, scroll-linked reveals, SVG line drawing (the logo draw-in), text splitting and number counters.

## uistyleguide.com: <https://uistyleguide.com>

- A reference of 67 UI styles in 10 categories, each with a demo, palette, CSS notes, "works best for / avoid for", and a copy-paste prompt for coding agents.
- **How we use it:** before designing a new surface, look up the style the brand assigns to it (`brand/BRAND.md` §6: Minimal SaaS for apps, Bento + soft Glass + Aurora for marketing, BI clean for dashboards, Editorial minimal for email). Read its "avoid for" and its accessibility notes, then apply it **with our tokens**, never its palette.
- Its prompts say to change visual design only, keep layout and behaviour, keep focus states, label icon-only controls and respect reduced motion. Those are our rules too.
