<p align="center"><img src="assets/logo.svg" width="96" alt="Promptuary logo"></p>

# Promptuary

**The unified hub for AI skills, knowledge, and dev tools.**

Small, private, fast tools that run in your browser, plus a hub site and a newsletter, all built on one shared brand system.

## Products

| Product | Folder | Facet | Live |
|---|---|---|---|
| Markdown: reader, editor and presenter | [`markdown/`](markdown/) | 🟣 violet | <https://markdown.promptuary.in> |
| AI Vault: prompts, skills and commands | [`ai_vault/`](ai_vault/) | 🟣 violet | <https://vault.promptuary.in> |
| Notes | [`notes/`](notes/) | 🟡 amber | <https://notes.promptuary.in> |
| Todos | [`todos/`](todos/) | 🟢 teal | <https://todos.promptuary.in> |
| Tasks (Pomodoro) | [`tasks/`](tasks/) | 🔴 coral | <https://tasks.promptuary.in> |
| Draw: diagrams and whiteboards | [`draw/`](draw/) | 🩷 magenta | <https://draw.promptuary.in> |
| Hub website | [`website/`](website/) | 🟣 violet | <https://promptuary.in> |
| Newsletter | [`facet/`](facet/) | 🟡 amber | <https://news.promptuary.in> |
| Blog: technical deep dives | [`blogs/`](blogs/) | 🟡 amber | <https://blogs.promptuary.in> |
| Research: important papers in plain words | [`research/`](research/) | 🟡 amber | <https://research.promptuary.in> |
| Top Shelf: everything buzzing in AI, ranked | [`top-shelf/`](top-shelf/) | 🟡 amber | <https://top.promptuary.in> |
| PDF: private PDF, image and document tools | [`pdf/`](pdf/) | 🟢 teal | <https://pdf.promptuary.in> |
| Dev: everyday developer tools | [`dev/`](dev/) | 🟢 teal | <https://dev.promptuary.in> |
| AI: a course on AI and data science | [`ai/`](ai/) | 🟡 amber | <https://ai.promptuary.in> |
| Learn: a course on software engineering | [`learn/`](learn/) | 🟡 amber | <https://learn.promptuary.in> |
| AI Frameworks: a course on building agents | [`ai-frame/`](ai-frame/) | 🟡 amber | <https://ai-frameworks.promptuary.in> |

Each product is its own git repository and deploys to GitHub Pages on its own. This root repo holds only the brand system, the skills and the hub `website/`. The `.gitignore` is an allow-list, so app folders are never tracked here. Every app lives at `<app>.promptuary.in`.

## Brand system

- [`brand/BRAND.md`](brand/BRAND.md): the brand. One cube, many faces: each app takes one facet of the logo as its accent colour.
- [`brand/tokens/`](brand/tokens/): CSS tokens (light, dark, high contrast, facets, shadcn aliases), the Tailwind v4 bridge, JSON tokens, the ECharts theme and anime.js motion presets.
- [`brand/templates/`](brand/templates/): the IconPark icon wrapper and a `components.json` with the React Bits and Kokonut UI registries.
- [`docs/ENGINEERING.md`](docs/ENGINEERING.md): engineering standards for every app.
- [`docs/UI-LIBRARIES.md`](docs/UI-LIBRARIES.md): how we use IconPark, Watermelon UI, Kokonut UI, React Bits, Apache ECharts, anime.js and uistyleguide.com.

## Claude Code skills

The `promptuary-*` skills in [`.claude/skills/`](.claude/skills/) teach Claude to apply the system: **brand**, **ui**, **landing**, **charts**, **motion**, **new-app**, **email** and **ship**. Alongside them are 18 reviewed community skills (Vercel React, shadcn, Tailwind, Anthropic frontend-design and webapp-testing, Emil Kowalski's design and motion skills, Cloudflare web-perf, SEO, copywriting, Resend). See [`docs/SKILLS.md`](docs/SKILLS.md) for the catalogue and precedence rules. [`CLAUDE.md`](CLAUDE.md) is read in every subfolder.

Skills load from the folder where Claude Code is started. To use them while working inside an app folder:

```bash
./scripts/link-skills.sh readme      # symlinks all root skills into readme/.claude/skills/
./scripts/link-skills.sh --user      # or: install them for your user, available everywhere
```

## Starting a new product

Ask Claude: *"Create a new Promptuary app called X"*. The `promptuary-new-app` skill scaffolds it with the shared stack, tokens, icons, theming, PWA and deploy workflow.
