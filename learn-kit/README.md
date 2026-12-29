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
| `page/slides.js`, `deck.js`, `download.js`, `slides.css` | `kit/` | slides: the dialog, presenting and the speaker window; how a deck is made and a slide is drawn; PowerPoint and print. Loaded only when somebody uses them |
| `tools/slides.mjs` | | reads the `@slides` block of a lesson, and stops the build at anything that would not fit on a slide |
| `tools/lists.mjs` | | makes the paths, the cards and "Every lesson". It stops when a path has a lesson before one that it needs |
| `page/reader.js` | `kit/reader.js` | listen, summarise, translate, share, the reading line, print. To correct a lesson in public, add it to `corrections` in the course's `config.js` |
| `tools/page.template.html` | `<lesson>/index.html` | the page around every lesson. `tools/pages.mjs` fills it, and writes the library, 404, sitemap and offline worker |
| `tools/` | `tools/kit/` | build, search index, offline worker, icons, libraries, the check in Chrome, lint rules |
| `test/` | `tests/kit/` | unit tests: saved data, backups, search, release notes, slides |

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

## Slides

Every lesson can be presented, and downloaded as PowerPoint or PDF. A lesson without a deck of its own gets one in the browser, made from its text: the name and lead, one slide for each `h2` with its first list, table, drawing, chart or code, each “remember” box, and the last question. AI Frameworks uses only this way.

For a better deck, end the lesson in `content/NN-*.md` with one block:

````
@slides 8
--- When the same question gets two answers
- Ordinary software: same input, same output
- AI features: same input, different output
??? What I say here. Any number of lines, until the next slide.
--- Nothing is sent without a yes
@diagram approval-gate | Nothing is sent without a yes
??? One note can cover every step of the drawing.
--- Decline the request | demo
1. Open the pending request
2. Press Decline
=> The sent folder stays empty
??? Switch to the live tool here.
@end
````

| Line | What |
|---|---|
| `@slides 8` | begins the block. The number is the planned length in minutes, added up at the end of the build |
| `--- Title` | begins a slide. With nothing below it, it is a title slide |
| `--- Title \| demo` | something shown live: steps on the left, the `=>` lines on the right |
| `??? Notes` | speaker notes, until the next slide |
| anything else | as in a lesson: a list, a paragraph, a table, code, `!!!`, `@diagram`, `@chart`, or a `??` question on a slide of its own |

- **Speaker notes are public.** The site is static, so everybody can open `slides/<id>.json`. Never write anything there that a reader must not see.
- The look follows from what is on the slide. There is nothing to choose.
- The build stops at a title over 60 characters, more than 5 points, a point over 14 words, a table over 6 rows, and two drawings or charts on one slide. The check in Chrome stops at a slide that sticks out, in all three courses.
- When the block has none, a first slide with the lesson’s name and a last slide are added. The last one takes the lesson’s last `!!!`, or its lead when it has none.
- A module deck begins each lesson with a chapter slide, in place of that first slide.
- To record: `/<lesson>/?present=module&slide=12&clean=1` opens slide 12 of the module without any buttons. `present=lesson` is one lesson.
- **Hide Promptuary branding** in the dialog is remembered (`plain` in the settings for slides). It takes the logo and the name off every slide, and out of the PowerPoint file, its name and the link on its first slide. The name of the course stays. Links inside a lesson stay too.

## Files that belong to a lesson

Put templates and practice sheets in `site/files/` and link to them with `[Name](files/name.xlsx)`. Letters, digits, `-`, `_` and dots only. The link downloads the file, and the build stops when the file is missing.
