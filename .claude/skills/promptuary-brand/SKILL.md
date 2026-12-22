---
name: promptuary-brand
description: Apply the Promptuary brand (name, tagline, logo, facet colours, typography, icons, voice and UI copy) to anything made for the Promptuary family of apps, the hub site or the newsletter. Use whenever you write UI copy, choose colours or fonts, place the logo, name a product or feature, write a tagline, headline, release note or social post, or need to know which facet colour an app uses.
---

# Promptuary brand

**Promptuary: the unified hub for AI skills, knowledge, and dev tools.**

The brand source of truth is `brand/BRAND.md` in the Promptuary root (the folder that contains `brand/`; from inside an app folder it is `../brand/`). Read it before making brand decisions. This skill is the short version.

## Core idea

The logo is an isometric cube around a **P**, with five coloured facets. **The cube is the hub; each app is one facet.** Each app takes one facet colour as its working accent (`<html data-facet="…">`). Each app also has its own version of the cube in that colour (`brand/logos/`). The neutrals and the prism gradient stay the same everywhere.

| Facet | Hex (fills) | Ink (text on light) | Pillar | Apps |
|---|---|---|---|---|
| violet | `#581CF9` | `#581CF9` | AI skills, primary brand | hub, Markdown, AI Vault, **all AI features** |
| amber | `#FEAA02` | `#8A5300` | Knowledge | Notes, Newsletter, Blog |
| teal | `#21A98D` | `#0B7560` | Dev tools | Todos, PDF, dev utilities |
| coral | `#F75153` | `#C42B2E` | Focus | Tasks |
| magenta | `#EB2C87` (fill `#D41A75`) | `#B8166A` | Create | Draw |

## Non-negotiables

1. **Colours come from tokens** (`brand/tokens/promptuary.css`). Never hard-code hex in components. Raw facet hex is for fills and graphics; `-ink` is for text.
2. **Text on fills:** white on violet and magenta; `#13111F` on coral, amber and teal.
3. **The prism gradient** (`var(--pr-prism)`) appears at most once per screen, never behind body text.
4. **Type:** Inter (UI and body), Inter Display (headlines, 700–800, −0.035em), JetBrains Mono (code, numbers). Self-hosted.
5. **Icons:** IconPark only (<https://iconpark.oceanengine.com/home>, `@icon-park/react`), always through the app's `icons` wrapper. AI = Sparkles (`Magic`), private = Lock.
6. **AI features are violet with Sparkles in every app** and say "on your device" when they are.
7. **Logo:** `assets/logo-mark.svg` for Promptuary as a whole, the app's own mark from `brand/logos/` inside an app. Don't recolour, rotate or add effects, and don't place it on the prism or on photos. Clear space is 25% of its width. Lock-up: mark + **Promptuary** (Inter Display 700) + product noun (500, `--accent-ink`).

## Voice

- Crafted, precise, quietly delightful, private, generous. Never hype.
- Sentence case and plain words. Verb-led headlines. "Write, preview and present Markdown, entirely in your browser."
- Say what happened and how to undo it. Errors give the cause and the next step.
- Banned words: revolutionary, supercharge, unleash, magic, seamless, game-changing, "AI-powered" as a headline.
- Products are named **Promptuary + noun** (Promptuary Notes). Inside the app and in the browser tab, the noun alone.
- Use an ellipsis (…) only when an action opens another step.

## Copy checklist

- [ ] Does the headline say what the thing *does*, in under 10 words?
- [ ] Is "private / runs on your device / free" stated where true?
- [ ] Do button labels match the tooltip, the aria-label and the Help text exactly?
- [ ] Sentence case? No hype words?

## Style direction per surface (from uistyleguide.com)

- Apps: minimal, flat SaaS with soft depth.
- Marketing: bento grid + soft glass chrome + aurora/mesh hero.
- Dashboards: BI clean.
- Email: editorial minimal.

For building UI, use the `promptuary-ui` skill. For landing pages, use `promptuary-landing`.

## Pair with

`copywriting` for longer marketing copy. The voice rules above win over its defaults. Promptuary rules win on any conflict (see `docs/SKILLS.md`).
