---
name: promptuary-learn
description: How the three Promptuary courses (Learn, AI, AI Frameworks) are built and kept in step. Covers the shared learn-kit, writing or changing a lesson, paths, quizzes, links between courses, corrections, adding a feature to all three, starting a fourth course, and the quarterly recheck. Use for any work in learn/, ai/, ai-frame/ or learn-kit/.
---

# Promptuary courses

Three courses, one engine. `learn/` (software engineering), `ai/` (AI and data science) and `ai-frame/` (four agent frameworks) are separate repos with separate addresses. Everything they share is in `learn-kit/`, and each has a copy. Read `learn-kit/README.md` for what each file does, and the course's own `CLAUDE.md` for how its lessons are written.

## The one rule

**Change shared code in `learn-kit/` only.** Then:

```bash
scripts/sync-learn-kit.sh --write          # copies the kit, and checks the links between the courses
cd <course> && npm run build && npm test && npm run lint && node tools/kit/check.mjs --only use
```

Do this for all three. A copy inside a course (`site/kit`, `web/static/kit`, `tools/kit`, `tests/kit`) is never edited. Don't sync while a check runs: the check reads the folder.

## Where things are

| To change | Edit | Not |
|---|---|---|
| A lesson of Learn or AI | `content/NN-*.md` | `site/chapters/` |
| A lesson of AI Frameworks | `web/static/chapters/<id>.html` | the parts between `<!-- paths -->` and `<!-- deeper -->` comments |
| The list of lessons | the head of each lesson in `content/`, or `web/static/chapters.js` | `course.js` in Learn and AI |
| A path | `content/paths.txt`, or `ai-frame/tools/paths.txt` | the page "Choose a path" |
| "Go deeper" | `learn-kit/links.json` | `tools/kit/deeper.json` |
| A correction readers should see | `corrections` in the course's `config.js` | |
| Help | `TOPICS` in `learn-kit/page/find.js` for all, `help` in `config.js` for one course | |
| The page around a lesson | `learn-kit/tools/page.template.html` | any `index.html` |
| The slides of a lesson | the `@slides` block at its end, in `content/NN-*.md` | `site/slides/` |
| A file to download with a lesson | `site/files/`, linked as `[Name](files/name.xlsx)` | |
| Icons | `learn-kit/tools/build-icons.mjs`, then `npm run assets` | `icons.js` |

## Add a lesson

1. Write it as the course's `CLAUDE.md` says: plain words first, code that was really run, a source for every fact, a question at the end.
2. Give it a level, the lessons to read first, and a short address. **The address is for ever**: old links, saved progress and practice all use it.
3. Put it in a path if it belongs in one. The build stops when a path has it before something it needs.
4. Add a pair to `links.json` if another course has a lesson on a related subject.
5. Update the number of lessons on the hub (`website/index.html` and the course's page there) and in `PLAN.md`.

## Slides

Every lesson can be presented and downloaded as slides. Without a `@slides` block the deck is made from the lesson in the browser, so **a lesson needs no slides to have some**. Write a block when the lesson will be recorded. The format and all rules are in `learn-kit/README.md`, two examples are at the end of `agent-safety` and `human-in-the-loop` in `ai/content/19-agents.md`.

- One idea for each slide. The slide has the few words people remember, the notes have what is said.
- At most 5 points of 14 words, 6 rows, one drawing or chart. The build stops at more. Shorten the text; never make the font smaller.
- Prefer a drawing of the lesson to a list, and one demo to three slides about it.
- Notes are public. No names, no plans, no “cut this later”.
- After a change to `kit.css`, drawings or charts, run the group `use`: it measures every slide of the course.

## Add a feature to all three

- It goes in `learn-kit/page/`, with a check in `learn-kit/tools/check.mjs` (group `use`), and a unit test in `learn-kit/test/` if it saves something or works something out.
- Something only one course has goes in that course's `app.js`, through `start({ checked, draw, elements })`.
- Saved data: `saved.js` is the only file that touches the browser's storage. A new thing gets a new name in `KEYS`, in all three `config.js`. Never rename one, never change `tests/saved-data.json`. Add it to the backup, to `STORES`, and to a Delete button with Undo.
- The first message of an `IntersectionObserver` can hold several entries. Use the last.
- Don't hide things with `visibility` while they load. It is inherited, so nested words follow a frame later for each level.

## Look and words

Amber for all three. **Calm** is the default, made for long reading. **Bold** is a choice in Settings. Check both, with light, dark, sepia and high contrast. Only what uses AI on the device is violet. British spelling, short sentences, no hype. A lesson is complete without AI, without sound, without a connection, and can be read without JavaScript.

## Release

All three together when the kit changed: minor version in `config.js`, `package.json` and `package-lock.json`, at most four notes. The first note is shown once to every returning reader, so it must be about them. Push each repo; GitHub checks 13 parts and deploys. Then `node .claude/skills/promptuary/scripts/family-check.mjs learn ai ai-frameworks`.

## Every quarter (next: March 2027)

1. `node tools/kit/links.mjs` in Learn and AI: every outside link. In AI Frameworks, open the official docs named in the lessons.
2. AI Frameworks: install the newest versions of the four frameworks, run all examples and tests, read the release notes, fix the lessons.
3. AI: prices, model names, laws and "state of the art" age fastest. Learn: versions of tools and cloud services.
4. Change the date a course was checked (`checked` in `content/course.json`, `CHECKED` in `chapters.js`) **only after really checking**. Put what was wrong in `corrections`.
5. Read the mistakes people reported on GitHub.
6. The full check on all three (`node tools/kit/check.mjs --all`), and Lighthouse on a first page and a lesson: Performance 90 or more, the rest 100.

## A fourth course

Start from `learn/`, the simplest: copy it without `content/`, change `config.js` (name, address, storage names that begin with the new address), `tools/course.mjs`, the logo from `brand/logos/`, and `CNAME`. Then add it to `scripts/sync-learn-kit.sh`, `COURSES` in `scripts/learn-links.mjs` and in `learn-kit/tools/lists.mjs`, `brand/tokens/tokens.json`, `apps.md` and the hub.
