# learn-kit

What the three courses share: **Learn** (`learn/`), **AI** (`ai/`) and **AI Frameworks** (`ai-frame/`). Each course is its own repo and deploys alone, so each holds a copy. **Change it here, never in a course.**

```bash
scripts/sync-learn-kit.sh            # which copies are out of date?
scripts/sync-learn-kit.sh --write    # copy the kit into the three courses
```

Then, in each course: `npm run build && npm test && npm run lint && npm run check`.

| Here | In a course | What |
|---|---|---|
| `page/` | `site/kit/` (AI Frameworks: `web/static/kit/`) | the header, menu, lessons, Settings, Help, search, saved data, drawings, charts, quiz, `kit.css` |
| `page/paths.js`, `page/find.js` | `kit/` | paths, Continue and filters; the search on ⌘K and Help. Common Help topics are in `find.js`, a course adds its own in `config.js` |
| `links.json` | `tools/deeper.json` | related lessons in two courses, shown as "Go deeper". The sync script checks that each lesson exists and that every path leads to another course |
| `page/practice.js` | `kit/practice.js` | quiz and flash cards. What was missed or seen comes back after 1, 3, 7, 16 and 35 days (`answered` in `saved.js`) |
| `tools/lists.mjs` | | makes the paths, the cards and "Every lesson". It stops when a path has a lesson before one that it needs |
| `page/reader.js` | `kit/reader.js` | listen, summarise, translate, share, the reading line, print. To correct a lesson in public, add it to `corrections` in the course's `config.js` |
| `tools/page.template.html` | `<lesson>/index.html` | the page around every lesson. `tools/pages.mjs` fills it, and writes the library, 404, sitemap and offline worker |
| `tools/` | `tools/kit/` | build, search index, offline worker, icons, libraries, the check in Chrome, lint rules |
| `test/` | `tests/kit/` | unit tests: saved data, backups, search, release notes |

## What a course has of its own

| File | What |
|---|---|
| `config.js` | name, words for Settings and Help, version, release notes, storage names. **Never rename a storage name:** it holds people's progress |
| `app.js` | starts the kit, and adds parts only this course has |
| `style.css` | loaded after `kit/kit.css`: only what differs |
| `course.js`, `chapters/`, `scenes.js`, `chart-list.js` | the lessons, drawings and charts |
| `tools/course.mjs` | what the tools need to know: folder, port, which lessons the check tries |
| `tests/saved-data.json` | what an earlier version really stored. **Never change it.** Add a new file when the format grows |

`build.mjs` is for courses written in Markdown (Learn and AI). The lessons of AI Frameworks are HTML, so it has its own small `tools/build.mjs`.
