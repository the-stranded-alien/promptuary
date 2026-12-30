# Promptuary: root

**Promptuary: the unified hub for AI skills, knowledge, and dev tools.**

This folder holds every Promptuary product (tool apps, the hub website, newsletter, future tools) plus the **shared brand system** they all follow. Each app folder is its own git repo and deploys on its own.

## Map

```
Promptuary/
├── CLAUDE.md               ← you are here (applies to every subfolder)
├── README.md               ← human overview
├── assets/                 ← master logo (logo.svg, logo.png)
├── brand/
│   ├── BRAND.md            ← brand source of truth: idea, facets, colour, type, icons, motion, voice
│   ├── tokens/
│   │   ├── promptuary.css      ← CSS tokens: light / dark / high-contrast / facets + shadcn aliases
│   │   ├── tailwind-theme.css  ← Tailwind v4 @theme bridge
│   │   ├── tokens.json         ← same values, machine-readable (+ app → facet map)
│   │   ├── echarts-theme.js    ← ECharts themes 'promptuary' / 'promptuary-dark'
│   │   └── motion.js           ← anime.js v4 presets
│   ├── logos/              ← each app's own logo, built by logos/build.mjs (SVG + install icons)
│   ├── share/              ← the picture shown when a link is shared, built by share/build.mjs (--copy sends it to the hub and apps)
│   └── templates/
│       ├── icons.jsx           ← IconPark wrapper (the only way to use icons)
│       ├── pickers/            ← our dropdown and date picker (never the browser's own)
│       └── components.json     ← shadcn config with @react-bits and @kokonutui registries
├── PLAN.md                 ← where every project stands, open decisions, the order of work, new ideas
├── docs/
│   ├── ENGINEERING.md      ← standards for every app (distilled from markdown/Guidelines.md)
│   ├── UI-LIBRARIES.md     ← IconPark, Watermelon UI, Kokonut UI, React Bits, ECharts, anime.js, uistyleguide.com
│   └── SKILLS.md           ← every skill, when to use it, precedence, security notes
├── skills-lock.json        ← pinned versions of community skills (npx skills)
├── scripts/sync-brand.sh   ← says which apps have an outdated copy of the brand files (--write updates them)
├── scripts/sync-learn-kit.sh ← the same for learn-kit/, in the three courses
├── learn-kit/              ← what Learn, AI and AI Frameworks share. Change it here, never in a course
├── learn-plan.md           ← the ten phases that bring the three courses to common ground
├── scripts/learn-links.mjs ← checks `learn-kit/links.json`, the related lessons in two courses
├── scripts/link-skills.sh  ← makes the root skills available inside an app folder
├── .claude/skills/         ← promptuary and promptuary-* skills (below)
├── website/                ← hub site → promptuary.in (deployed by .github/workflows/pages.yml)
├── macos-widget/           ← Mac desktop widget that opens each app's website (built by its build.sh)
├── ai_vault/               ← Promptuary AI Vault (prompts, skills, commands), own repo
├── facet/                  ← Promptuary Newsletter (editions, reading list, composer), own repo
├── research/               ← Promptuary Research (papers explained in plain words), own repo
├── top-shelf/              ← Promptuary Top Shelf (AI topics ranked by buzz every day), own repo
├── ai/                     ← AI course (AI and data science), own repo
├── learn/                  ← Learn course (software engineering), own repo
├── ai-frame/               ← AI Frameworks course (part of Learn), own repo
└── markdown/ notes/ todos/ tasks/ draw/ pdf/ dev/ blogs/   ← apps (separate repos, ignored by this repo's allow-list .gitignore)
```

## Skills

| Skill | Use it for |
|---|---|
| **`promptuary`** | **Start here for any app work:** what every app must have, what each one lacks, and how to bring it up to the family standard (Markdown is the reference) |
| `promptuary-brand` | Colours, logo, facets, typography, voice, UI copy, naming |
| `promptuary-ui` | Any component, page or CSS work; pasting from Kokonut, React Bits or Watermelon; brand audit |
| `promptuary-landing` | Hub website, product landing pages, heroes, bento features, galleries |
| `promptuary-charts` | ECharts charts, dashboards, KPI tiles |
| `promptuary-motion` | anime.js animation, React Bits effects, micro-interactions |
| `promptuary-learn` | The three courses: the shared `learn-kit/`, lessons, paths, links between courses, the quarterly recheck |
| `promptuary-new-app` | Scaffolding a new app or site folder |
| `promptuary-email` | Newsletter issues, email templates, newsletter app |
| `promptuary-ship` | Verification and release checklist before calling anything done |

### Community skills (also in `.claude/skills/`, catalogue and review notes in `docs/SKILLS.md`)

React: `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions`, `shadcn`, `tailwind-design-system`. Design: `frontend-design`, `emil-design-eng`, `animate`, `choreograph`, `pick-ui-library`, `web-design-guidelines`. Quality: `webapp-testing`, `web-perf`. Growth: `copywriting`, `seo-audit`, `schema`, `resend`. Meta: `find-skills`.

**Precedence:** `brand/`, `promptuary` and `promptuary-*` skills > the app's own CLAUDE.md/Guidelines > community skills. Community skills give technique. They never change Promptuary colours, fonts, icons, voice or facets.

## Rules for every Promptuary task

1. **Brand first.** Follow `brand/BRAND.md`. Use tokens (never hard-coded colours), the app's facet, Inter / Inter Display / JetBrains Mono, and the brand voice.
2. **Icons:** IconPark only (<https://iconpark.oceanengine.com/home>, `@icon-park/react`), through the app's `icons` wrapper.
3. **Libraries, wherever they fit:** Watermelon UI (landing layouts), Kokonut UI (cards, buttons), React Bits (3D galleries, tilt cards, pixel and text effects, backgrounds), Apache ECharts (all charts), anime.js (motion), and uistyleguide.com for style direction. Always adapt pasted code to tokens. See `docs/UI-LIBRARIES.md`.
4. **Engineering:** follow `docs/ENGINEERING.md`: private by default, never lose data, accessible (zero axe violations in every theme), verified in real Chrome on the production build.
5. **Scope:** work only in the folder the task is about. Don't edit other apps, and don't change `brand/` from an app task without saying so (brand changes affect every app). Existing apps adopt the brand system only when the user asks to migrate them.
6. **Git:** each app is its own repo. Commit or push only when asked. Version every deploy (minor bump + release notes).
7. An app's own `CLAUDE.md` / `AGENTS.md` / `Guidelines.md` adds to these rules. Where it conflicts on app-specific detail, the app file wins. On brand (colour, icons, voice), this file and `brand/` win.
