# Promptuary plan

> *Promptuary* (Latin *promptuarium*): a storehouse, a place you draw what you need from, ready to hand.
> **The unified hub for AI skills, knowledge, and dev tools.**

Written 2026-12-06, rewritten 2026-12-23. This plan says where every project stands, what still needs a decision, the order of work, and what else we could build. Sizes are rough: **S** is a day or less of focused work, **M** a few days, **L** a week or more.

**In one paragraph:** the first version of every app is live, on the brand, and at level 2 or higher of the family standard. Two full courses, AI and Learn, and a new app, Dev, joined them on 2026-12-23, and the hub presents all of them. The order from here is: close the loose ends, then refine each app in turn. New apps are on hold until that is done.

---

## 1. Where we are

### Live

| Project | Folder | Facet | Address | Version | What it is today |
|---|---|---|---|---|---|
| **Hub** | `website/` | violet | promptuary.in | none | Home, and a page for each of the eleven apps and three courses. Brutal, Glass and Retro looks |
| **Markdown** | `markdown/` | violet | markdown.promptuary.in | 4.8.0 | Reader, editor and presenter. The family's reference app, and the only one at level 3 |
| **AI Vault** | `ai_vault/` | violet | vault.promptuary.in | 2.0.0 | 171 entries, 10 bundles and guides to nine AI tools. People keep their own entries beside them, and can sync to a folder |
| **Draw** | `draw/` | magenta | draw.promptuary.in | 1.0.0-rc.3 | Diagrams and whiteboards. Safe in two tabs, undo for every delete |
| **PDF** | `pdf/` | teal | pdf.promptuary.in | 2.3.0 | 73 PDF, image and document tools |
| **Todos** | `todos/` | teal | todos.promptuary.in | 0.4.1 | Board, calendar, repeats, reminders, Plan my day, Pomodoro, share links |
| **Tasks** | `tasks/` | coral | tasks.promptuary.in | 0.3.1 | A small focus timer with tasks |
| **Notes** | `notes/` | amber | notes.promptuary.in | 0.3.2 | A small rich text editor |
| **Newsletter** | `facet/` | amber | news.promptuary.in | 2.1.0 | An edition every day, published by a scheduled task at 11:59 and 23:59 IST. No email yet |
| **Blog** | `blogs/` | amber | blogs.promptuary.in | 2.2.2 | Over 130 technical posts. A scheduled task adds one or two a day at 07:00 IST |
| **Research** | `research/` | amber | research.promptuary.in | 0.1.0 | 115 papers from January 2025 on, explained in plain words. A scheduled task looks for new ones on Monday, Wednesday and Friday at 09:30 IST, and publishes only a good one |
| **Top Shelf** | `top-shelf/` | amber | top.promptuary.in | 0.5.0 | 918 topics ranked by how much they matter in AI, or by day since January 2025, each with products, GitHub projects, releases and stories. GitHub Actions counts it every morning, and a Claude task curates it at 09:30 and looks for new topics on every run. `/skills` has what to know when you build with AI. On the hub since 30 December |
| **AI Frameworks** | `ai-frame/` | amber | ai-frameworks.promptuary.in | 0.13 | The first Learn course: Pydantic AI, LangChain, LangGraph, Temporal. 57 lessons in 12 modules, seven paths, 64 examples, quiz and flash cards |
| **AI** | `ai/` | amber | ai.promptuary.in | 0.9 | A course on AI and data science: 198 lessons in 21 modules, seven paths, quiz and flash cards |
| **Learn** | `learn/` | amber | learn.promptuary.in | 0.9 | A course on software engineering: 247 lessons in 27 modules, ten paths, 27 worked design problems |
| **Dev** | `dev/` | teal | dev.promptuary.in | 0.1 | Eleven developer tools. What people paste is never saved or sent. More tools are being written |

Every app has its own repo and its own logo, Settings, Help, a ⌘K palette, backup and restore, an offline copy, and browser checks that must pass before it deploys. What each one still lacks is in [`apps.md`](.claude/skills/promptuary/references/apps.md).

**Shared foundation (done):** `brand/` (tokens, logos, ECharts theme, motion, icons), `docs/`, the `promptuary` family skill with its checking scripts, eight `promptuary-*` skills, 18 community skills, the Design System page.

---

## 2. Principles every step keeps

1. **Private by default.** No accounts, no servers holding user data, no telemetry. Anything that must touch a server is the exception, chosen deliberately and explained to users.
2. **Never lose data.** Undo, backups, and a tested migration whenever storage changes shape.
3. **One brand.** Tokens only, the app's facet, IconPark only, the brand voice. Exceptions are listed in `apps.md`.
4. **Accessible and verified.** Zero axe violations in every theme, real Chrome on the production build, no sideways scrolling on phones.
5. **Ship small and versioned.** Every deploy has a version and release notes, and passes its checks first.
6. **Finish before adding.** One new app at a time, and only when the one before it is finished.

---

## 3. Decisions

### Settled

| # | Decision | Outcome |
|---|---|---|
| **D1** | Notes | Stays its own app (2026-12-22) |
| **D2** | Tasks | Launched as its own app on 2026-12-22, not folded into Todos. Tasks stays the simple timer. Don't grow the same feature in both |
| **D3** | Todos' facet | Stays teal, as launched |
| **D6** | Lessons | Two static courses on their own addresses (2026-12-22) |
| **D8** | When the courses go live | Both went live on 2026-12-23, with every lesson they link to |
| **D4** | The old Todos and Notes sites | No notice and no export. Nobody uses them yet (2026-12-23) |
| **D9** | The next new app | Dev, live on 2026-12-23 |
| **D10** | The look of AI and Learn | Stays as it is for now. We look at the design of everything together, later (2026-12-23) |
| **D11** | More new apps | None for now. First we refine what we have. The ideas stay in section 6 (2026-12-23) |

D2 and D3 were settled by what we launched. Say so if you want to reopen them.

### Open

| # | Decision | Recommendation | Why |
|---|---|---|---|
| **D5** | Should the Newsletter also go out by email? | No, for now: everything stays on the client, with no services (2026-12-23). It works on the web and by RSS. When there are regular readers, use a sending service such as **Buttondown** or **Resend** | It means keeping readers' email addresses with a service, the first personal data we would hold |
| **D7** | Draw 1.0.0 | Release after a week of rc.2 without a data-loss bug, so from 2026-12-30 | rc.2 changed how boards are saved |

---

## 4. The order of work

### Step 1: Launch AI, Learn and Dev (done 2026-12-23)

- [x] AI, Learn and Dev are in their own repos and live on their own addresses.
- [x] On the hub: a page and a panel for AI, Learn, AI Frameworks and Dev, a "Which course is for you?" section in place of "Planned next", and a wider Apps menu.

What's left from the launch:

- [x] `family-check.mjs` on the four new addresses. Dev passes. The courses have a 2px taller header, which waits for the design review. AI Frameworks got its offline copy on 2026-12-24.
- [x] Keep one copy of the course engine: `learn-kit/`, since 2026-12-23 (see `learn-plan.md`).
- [ ] Finish and release the new tools for Dev. Then update the number of tools on the hub: it says eleven in several places.

### Step 2: Loose ends (S each)

- [x] **Enforce HTTPS** on every live site. Checked 2026-12-23: all 14 send `http://` to `https://`.
- [x] Every site has `sitemap.xml`, `robots.txt` and a share picture (`brand/share/build.mjs`). Dev's picture goes out with its next release. All 14 use the same logo now.
- [x] Brand sync: `scripts/sync-brand.sh` says which copies are out of date. All 24 match (2026-12-23).
- [x] Root docs list AI, Learn, AI Frameworks and Dev as live.
- [x] AI Vault: add our own `promptuary-*` skills as entries. Done in 1.10.0, rewritten for any project.

### Step 3: Improve every app (one at a time)

Each round: run the audit, pick from the table, build, verify, release. Suggested order, by how much a user gains:

| Order | App | Improve first | Then |
|---|---|---|---|
| 1 | **AI Vault** | Your own prompts, saved on the device (done in 2.0) | Try a prompt on the device, share one entry by link |
| 2 | **Todos** | Sync to a folder, so tasks reach a second device | Plan a day from a paragraph, tasks from messy text, a weekly review |
| 3 | **Notes** | Tags and pinned notes | Version history, Open in Markdown, images (needs a move to IndexedDB) |
| 4 | **Draw** | 1.0.0 (D7) | A trash for boards, explain a diagram on the device |
| 5 | **PDF** | Summarise and translate a document on the device | A list of past invoices |
| 6 | **Tasks** | Rename and reorder tasks, choose the number of sessions | A weekly chart of focus time |
| 7 | **Newsletter** | Test on real phones | Email, if D5 is ever reopened |
| 8 | **Blog** | Search inside posts | Series of posts |
| 9 | **Markdown** | Split the very large `src/App.jsx` | The desktop app in `markdown/desktop-app-plan.md` |
| 10 | **AI Frameworks** | Done with `learn-plan.md` (2026-12-24) | Recheck lessons when a framework changes |
| 11 | **Dev** | The tools being written now | A share target, so text can be sent to it from other apps |
| 12 | **AI and Learn** | Fix what the first readers trip over | Recheck lessons each quarter, a Run button once Code exists |

**Across all apps: make them work together.** This is what turns separate apps into one hub.

- [ ] "Open in…" between apps: a note into Markdown, a checklist into Todos, a Vault prompt into Notes, a Markdown file into PDF. Each app has its own private storage, so this needs a small shared handover format. Design it once.
- [ ] One backup guide on the hub: how to move everything to a new computer.

### Step 4: The hub as a real home (M)

- [ ] One JSON file that lists every app, its state and version. The home page, menus and app pages read from it, so nothing goes stale.
- [ ] `/changelog/`, gathering release notes from every app.
- [ ] Real screenshots or short recordings on the app pages.
- [ ] Measure Lighthouse. Targets: Performance 90 or more, the other three 100.

### Step 5: A design review of everything (later)

Look at all apps, courses and the hub side by side, and decide the look of the whole family, AI and Learn included (D10). Until then, keep each design as it is and fix only what is broken.

### Step 6: New apps (on hold)

On hold since 2026-12-23: first we refine what we have (D11). Later, one at a time, from section 6.

---

## 5. Risks

| Risk | What we do |
|---|---|
| Too many apps, none excellent | No new apps until the ones we have are refined (D11) |
| Scheduled posts publish a mistake with nobody watching | Checks before every deploy. Read a sample each week |
| Lessons go out of date, the ones on AI fastest | Every lesson shows when it was checked. Recheck the AI ones each quarter |
| Users lose data when an address changes | From now on, a notice and an export on the old address before any move |
| Brand copies drift apart | Sync script and CI check (step 2) |
| Two apps grow the same feature | Section 6 says which app owns what |

---

## 6. What else we can build

**On hold.** These are ideas to keep, not work to start. Refining what we have comes first (D11).

### The test

A new app should pass all six:

1. It clearly belongs to **AI skills, knowledge or dev tools**, or supports them.
2. It works **without an account or a server of ours**.
3. Being private is a **real advantage**, not a slogan.
4. People would use it **every week**.
5. It **reuses** something we have, and gives something back to another app.
6. It is too big to be a feature of an app we already have.

**Where the gaps are:** knowledge is well covered (Notes, Newsletter, Blog, the courses), and Dev now covers the everyday developer tools. AI skills has a library and a course, but nowhere to *try* things.

### Recommended, in this order

| # | App | Facet | What it does | Why it fits | Size |
|---|---|---|---|---|---|
| 1 | **Prompt Lab** | violet | Write a prompt with variables, run it on several models side by side with your own key, save versions, score the answers | The missing half of AI Vault: find a prompt there, improve it here, save it back. The AI course can use it for exercises | L |
| 2 | **Recall** | amber | Flashcards that return just before you forget them | Both courses already have flash cards, but only for their own words. Cards can also come from Notes and Markdown. A reason to come back every day | M |
| 3 | **Data** | teal | Open a CSV, Excel, JSON or Parquet file, ask questions in SQL, make a chart | Company data is exactly what people shouldn't upload. We have the chart theme, and Learn teaches the SQL | L |
| 4 | **Code** | teal | Run Python, JavaScript and SQL in the browser, and save snippets | The courses show recorded output today. With this, every example gets a Run button | L |
| 5 | **Images** | magenta | Mark up a screenshot, hide private parts, resize, remove a background | Hiding private parts on the device is a real reason to choose us. Feeds Blog, Draw and Markdown | M |

**Dev** was first on this list, and went live on 2026-12-23.

**Settle these before starting:**

- **Prompt Lab** is an exception to "nothing leaves your device": prompts go to the model provider the user chose. The app must say so plainly, and must leave keys out of backups. Check first which providers accept calls straight from a browser.
- **Data** and **Code** need large downloads (a database engine, a Python runtime). Load them only when needed, and test on a phone.
- **Images** overlaps with PDF's *Compress image* and *Image converter*. Those stay in PDF. Images is for editing.

### Not apps, but worth building

| Idea | What it does | Size |
|---|---|---|
| **Browser extension** | Save a page or selection to Markdown, Notes, Todos or AI Vault. Uses the handover format from step 3 | M |
| **Vault in the terminal** | One command that installs a skill or command from AI Vault into a project. People need skills there, not on a website | S to M |
| **Vault for AI assistants** | A small MCP server that runs on the user's computer, so an assistant can search the Vault | S to M |
| **More Learn courses** | In the style of AI Frameworks, one subject each: coding with AI assistants, PostgreSQL, Kubernetes. After the first readers have used AI and Learn | L each |

### Better inside an app we have

| Idea | Where it belongs |
|---|---|
| Builder for skills, `CLAUDE.md` and `AGENTS.md` files | AI Vault, together with "your own prompts" |
| Token counter and model price comparison | Prompt Lab |
| Slides | Markdown, which already presents |
| Diagrams from text | Draw or Markdown |
| Journal | Notes |
| Habits | Todos, which already has repeats |
| Resumes and invoices | PDF, which already has both |
| Bookmarks and read later | The browser extension, saving to Markdown |

### Not now

| Idea | Why not |
|---|---|
| Our own AI chat | Many good ones exist, and it needs a server or the user's key. Prompt Lab is the useful part |
| API client (like Postman) | Browsers block requests to most APIs. It would need a desktop app |
| Live collaboration, team accounts | Needs servers that hold user data, against principle 1 |
| Password manager | One mistake does great harm, and trusted ones exist |
| Budgeting, health, recipes | Useful, but not AI skills, knowledge or dev tools |

These ideas come from what we already have and where the gaps are. **Demand has not been researched.** Before starting any of them, spend a few hours on what people search for, what the best existing tools do badly, and what ours would do better.

---

## 7. Next actions

1. Finish Dev's new tools, release them, and update the hub.
2. Do the loose ends in step 2.
3. Start the app rounds with AI Vault.
