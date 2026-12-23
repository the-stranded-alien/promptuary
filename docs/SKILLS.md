# Claude skills for Promptuary

All skills live in the root [`.claude/skills/`](../.claude/skills/). There are two kinds:

1. **`promptuary` and `promptuary-*` (ours).** Brand, design system and process. **These win** whenever advice conflicts.
2. **Community skills.** Deep expertise in React, design, testing, performance, SEO, copy and email, installed with the [skills CLI](https://agenticskills.io/learn/npx-skills-cli) from [agenticskills.io](https://agenticskills.io) / [skills.sh](https://skills.sh). Versions are pinned in [`skills-lock.json`](../skills-lock.json).

## Precedence

`brand/BRAND.md` and the `promptuary-*` skills > the app's own `CLAUDE.md` / `Guidelines.md` > community skills.

Community skills supply *technique*. They never override Promptuary colours, fonts, icons (IconPark only), voice or the facet system. Examples:

- **frontend-design** pushes for a bold, distinctive aesthetic. In Promptuary, apply that energy *inside* the brand: layout, composition, typography scale, motion moments. Never new palettes or fonts.
- **shadcn** and **tailwind-design-system** use shadcn's token names. Our `promptuary.css` already defines those names (`--primary`, `--muted-foreground`…), so follow their structure while the values come from our tokens.
- **pick-ui-library** may suggest other libraries. Prefer the ones in `docs/UI-LIBRARIES.md` (Kokonut UI, Watermelon UI, React Bits, ECharts, anime.js, IconPark) when they cover the need.

## Catalogue

| Skill | Source | Use it for |
|---|---|---|
| **promptuary** | ours | The family standard: what every app must have, each app's gaps, and the steps to close them. Routes to the skills below |
| **promptuary-brand** | ours | Colours, logo, facets, type, voice, naming |
| **promptuary-ui** | ours | Any UI work; pasting from Kokonut, React Bits or Watermelon; brand audit |
| **promptuary-landing** | ours | Hub site and product landing pages |
| **promptuary-charts** | ours | ECharts dashboards and KPI tiles |
| **promptuary-motion** | ours | anime.js presets, React Bits effects |
| **promptuary-learn** | ours | Any work on the three courses or `learn-kit/` |
| **promptuary-new-app** | ours | Scaffolding a new app or site |
| **promptuary-email** | ours | Newsletter and email templates |
| **promptuary-ship** | ours | Verification and release checklist |
| *React and frontend engineering* | | |
| vercel-react-best-practices | vercel-labs/agent-skills | React/Next.js performance rules (waterfalls, bundle size, re-renders) |
| vercel-composition-patterns | vercel-labs/agent-skills | Component APIs: compound components, avoiding boolean-prop sprawl |
| vercel-react-view-transitions | vercel-labs/agent-skills | React `<ViewTransition>`, theme and route transitions |
| shadcn | shadcn-ui/ui | shadcn CLI, registries (`@react-bits`, `@kokonutui`), composing components |
| tailwind-design-system | wshobson/agents | Tailwind v4 tokens, `@theme`, component variants |
| *Design and polish* | | |
| frontend-design | anthropics/skills | Aesthetic direction, avoiding templated look (within the brand) |
| emil-design-eng | emilkowalski/skills | Design-engineering polish, the invisible details |
| animate | emilkowalski/skills | Deciding whether and how to animate (curve, duration, properties) |
| choreograph | emilkowalski/skills | Coordinating multi-element motion |
| pick-ui-library | emilkowalski/skills | Library choice for toasts, drawers, command menus, virtualization… |
| web-design-guidelines | vercel-labs/agent-skills | UI, accessibility and UX review against the Web Interface Guidelines |
| *Quality* | | |
| webapp-testing | anthropics/skills | Playwright scripts against a running local app |
| web-perf | cloudflare/skills | Core Web Vitals and Lighthouse audits (uses Chrome DevTools MCP) |
| *Growth and content* | | |
| copywriting | coreyhaines31/marketingskills | Landing, homepage and pricing copy (in the Promptuary voice) |
| seo-audit | coreyhaines31/marketingskills | Technical SEO for the hub and product sites |
| schema | coreyhaines31/marketingskills | JSON-LD (SoftwareApplication, FAQ, Organization) |
| resend | resend/resend-skills | Sending, receiving and templates with Resend, if the newsletter uses it |
| *Meta* | | |
| find-skills | vercel-labs/skills | Searching for and installing more skills (`npx skills find …`) |

Also available globally in this Claude Code setup (not in this folder): **ui-ux-pro-max** (plugin) and **dataviz**.

## Notes from the security review (2026-12-05)

All skills were downloaded to a scratch folder and read before install. They are markdown, plus a few small local helper scripts (`webapp-testing/scripts/with_server.py`, `shadcn/scripts/showcase-coverage.mjs`, `resend/references/fetch-all-templates.mjs`). None sends data anywhere on its own.

- **shadcn** runs `npx shadcn@latest info --json` when it loads, to read the project's `components.json`. Its frontmatter pre-approves `npx shadcn@latest …` commands (`allowed-tools`), so those run without a permission prompt while the skill is active. Remove that `allowed-tools` line if you'd rather approve each one.
- **web-perf** expects the Chrome DevTools MCP server for measurements.
- **resend** examples need `RESEND_API_KEY`. Never commit it.

## Managing skills

```bash
npx skills list                       # what's installed here
npx skills find "react testing"       # search the ecosystem
npx skills add owner/repo@skill -a claude-code -y    # add one (project scope, Claude Code)
npx skills check                      # any updates? (report only)
npx skills update                     # update pinned skills; review the diff before keeping it
```

Set `DISABLE_TELEMETRY=1` to turn off the CLI's telemetry. **Review a new skill before keeping it.** Skills run with full agent permissions. Then add it to the catalogue above.

To use these skills while working *inside* an app folder, run `./scripts/link-skills.sh <app>` (or `--user`).
