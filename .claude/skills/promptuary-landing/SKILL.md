---
name: promptuary-landing
description: Design and build Promptuary marketing surfaces (the hub website, product landing pages, About, changelog and pricing pages, onboarding and empty-state showcases) using Watermelon UI blocks, React Bits effects (3D galleries, tilted cards, pixel and text effects, animated backgrounds), Kokonut UI cards and buttons, and anime.js scroll reveals, all themed with Promptuary tokens. Use when asked for a website, landing page, hero, feature section, pricing, FAQ or showcase.
---

# Promptuary landing pages

Style: **bento grid + soft glass chrome + aurora/mesh hero** (see `brand/BRAND.md` §6 and <https://uistyleguide.com> for the Bento Grid, Glassmorphism and Aurora styles' "avoid for" and accessibility notes). Libraries and install commands are in `docs/UI-LIBRARIES.md`. Use the `promptuary-ui` skill rules for every component.

## Page recipe (hub or product page)

1. **Navbar** (Watermelon block). Logo lock-up on the left, 3–5 links, a theme toggle, and one primary CTA. `.pr-glass`, sticky, `--header-h` 56px.
2. **Hero**
   - Eyebrow: a pill with the facet dot and "Free · Private · Works offline".
   - Headline: Inter Display at 60–76px, −0.035em. At most **one** word or phrase in `.pr-prism-text`, or animated with React Bits Split Text, Blur Text or Rotating Text.
   - Subhead: 18–20px in `--text-2`, under 24 words, saying what it does.
   - CTAs: one primary (Kokonut Gradient Button or plain `bg-accent`), plus one secondary ("See how it works").
   - Background: a React Bits **Aurora / Iridescence / Silk / Particles** coloured with the facet hex values at low intensity, **or** a CSS mesh using `--pr-prism` at 12–18% opacity. Lazy-load WebGL. Use a static gradient under reduced motion. Text over it must still pass 4.5:1, so add a `--bg-app` scrim if needed.
   - Visual: a product screenshot in a 28px-radius frame with `--shadow-xl`, or a React Bits **Tilted Card**.
3. **Proof strip:** "Runs in your browser · No account · Open source", using IconPark Lock, Lightning and Github icons.
4. **Bento features** (Kokonut Widget Grid, React Bits Magic Bento / Spotlight Card, or Watermelon features block). 5–7 tiles, mixed spans, each with an icon (multi-colour, 24px), a 3–6 word title, one sentence, and optionally a live mini-demo. Reveal with `staggerIn` from `brand/tokens/motion.js`.
5. **Product gallery** (hub only): React Bits **Dome Gallery / Circular Gallery / Tilted Card** of app screenshots. Each app card uses its facet as a border glow. Each item is a link with a real label.
6. **Stats or charts** (optional): ECharts with the Promptuary theme, or Kokonut Metric Cards with `countUp`.
7. **Pricing:** "Free. Forever." A single card. Optional "Support the project" link.
8. **FAQ:** Watermelon FAQ block with an accessible accordion (`button[aria-expanded]`).
9. **Newsletter signup:** an email field + button, "One email a month. Unsubscribe anytime." Amber facet accent.
10. **Footer:** Watermelon footer, with every Promptuary app listed with its facet dot.

## Hub-specific

- The hub's facet is **violet**. Each product card uses **its own facet** (dot, border glow, icon tint) so the hub visibly shows the "many faces, one cube" idea.
- Group products by pillar: **AI skills** (violet), **Knowledge** (amber), **Dev tools** (teal), plus Focus (coral) and Create (magenta).
- Hero animation idea: draw the logo cube in with anime.js (`createDrawable` / SVG stroke) and settle each facet in turn, 900ms total. Show it static under reduced motion.

## Rules

- One prism moment per screen. One primary CTA per section.
- Every React Bits/WebGL effect: lazy-loaded, paused off-screen (`IntersectionObserver`), with a reduced-motion fallback, and skipped on `saveData` connections.
- Section rhythm: `--space-24` vertical padding on desktop, `--space-16` on mobile. Max width 1200px. 12-column grid.
- Lighthouse targets: Performance ≥ 90, Accessibility 100, Best practices 100, SEO 100. Static export with Open Graph image (logo + prism on `--bg-app`).
- Check at 1280, 900 and 390px, in light and dark, and with reduced motion on.

## Pair with

`frontend-design` (bold composition *within* the brand), `copywriting` (headlines and sections in the Promptuary voice), `seo-audit` and `schema` (SoftwareApplication, Organization and FAQ JSON-LD), `choreograph` (hero entrance sequencing) and `web-perf` (Lighthouse ≥ 90). Promptuary rules win on any conflict (see `docs/SKILLS.md`).
