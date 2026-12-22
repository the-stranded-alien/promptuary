# Browser features and on-device AI

Everything here is progressive: check that the browser has it, use it, and leave the app complete without it. Never show a button that can't work. If a feature is missing in this browser and people would look for it, one line in Settings says which browser has it.

Contents: [Install](#install) · [Offline](#offline) · [Which features to use](#which-features-to-use) · [On-device AI](#on-device-ai) · [Privacy and safety](#privacy-and-safety)

## Install

`public/manifest.webmanifest`:

```json
{
  "name": "Promptuary Notes", "short_name": "Notes",
  "description": "Private notes in your browser. Works offline.",
  "id": "/", "start_url": "/", "scope": "/", "display": "standalone",
  "background_color": "#F4F3FA", "theme_color": "#FEAA02",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" },
    { "src": "/favicon.svg", "sizes": "any", "type": "image/svg+xml", "purpose": "any" }
  ]
}
```

`theme_color` here is the app's facet colour from `tokens.json`. **Never change `id`** on a live app: installed copies would stop updating.

Settings → App shows an install card (`markdown/src/appInstall.js`): Install when the browser offers it, "Installed" when it is, and otherwise how to do it in this browser. No install banner over the work.

Useful extras: `shortcuts` for one or two main actions ("New note"), and `file_handlers`, `share_target` and `launch_handler` where the app opens files. `markdown/public/manifest.webmanifest` has all three.

## Offline

Reference: `markdown/public/sw.js` and `todos/src/sw.js`, with registration in `todos/src/pwa.js`.

- The cache is named `<app>-shell-<build id>`, the id set at build time. A new build is a new cache; old ones **with this app's prefix** are deleted when it activates.
- Save the app's own files at install, from a list made by the build. Pages: network first, then cache. Files with a hash in their name: cache first.
- Match with `ignoreVary: true`, or module scripts miss the cache.
- Don't precache big optional code (exporters, wasm, language data). Save it when first used, and say what works offline.
- Never cache another site's responses, errors, or user data.
- An update never reloads by itself. Show "Notes was updated." with **Reload**. Not on the first visit.
- In development, unregister any worker.
- Every app also needs the lazy-file fix in [quality.md](quality.md#deploying): a tab opened before a deploy asks for files that are gone.
- **Test:** load, go offline, reload, use the app, close and open it again.

Newsletter and Blog save the newest pages and whatever the reader opened or saved, with a limit, and show "You're offline. These pages are saved."

## Which features to use

| Feature | Good for | Without it |
|---|---|---|
| File System Access | Markdown, Draw, PDF: open and save real files | upload and download |
| View Transitions | changing theme, moving between list and detail | instant |
| Web Share, share target | sending or receiving text and files | Copy |
| Clipboard with images and formatted text | paste into Markdown, Notes, Draw, PDF | plain text |
| Speech recognition | adding tasks and notes by voice. **Check where it runs:** many browsers send the sound to a server. Say so before starting | typing |
| Speech synthesis | read aloud in Markdown, Newsletter, Blog. Prefer voices with `localService` | hidden |
| Wake Lock | presenting, a running timer, reading aloud | nothing |
| Notifications | the end of a timer, a reminder. Ask only when someone turns the feature on | sound and tab title |
| Badging | tasks due today, installed app only | nothing |
| Picture-in-Picture (document) | the timer in Tasks and Todos | tab title |
| Fullscreen | reading, drawing, presenting | hidden |
| `requestIdleCallback`, workers | search indexes, exports, parsing | `setTimeout` |
| Compression Streams, OffscreenCanvas, OPFS | PDF and image work without freezing | a worker library |
| Web Locks | one tab does a scheduled save or a folder sync | last one wins, carefully |

**Timers** must be right after the laptop sleeps or the tab is in the background: save the end time and work out what's left; never count ticks.

Ask for a permission only when the person uses the feature, never on load. If it's refused, keep going and don't ask again by yourself.

## On-device AI

Chrome and Edge have small AI models built in: `Summarizer`, `Translator`, `LanguageDetector`, `Writer`, `Rewriter`, `Proofreader` and `LanguageModel` (free prompts). Which are ready, and where, changes often. **Look at the current docs on developer.chrome.com before using one**, and never write a browser version into the interface from memory.

Reference: `markdown/src/onDeviceAi.js`. Smaller ones: `blogs/src/lib/onDevice.ts`, `facet/lib/ai.ts`, `todos/src/ai.js`, `draw/src/lib/localAI.ts`.

### Where it helps

| App | Worth having |
|---|---|
| Markdown | all of it, already there |
| Notes | summarise, fix writing, translate, suggest a title |
| Todos | split a task into steps (there), plan from a paragraph |
| Tasks | nothing. A timer doesn't need AI |
| PDF | summarise and translate the text of a document |
| Draw | a diagram from a description (there), explain a diagram |
| AI Vault | try a prompt on the device, improve a prompt, suggest tags |
| Newsletter, Blog | summarise, translate, read aloud (there) |
| AI, Learn | explain more simply, quiz me, translate |

If a person could do it faster by hand, leave it out.

### Rules

1. **Local only.** No request to any AI server, no API keys, no "bring your own key" by default. The interface says "on your device".
2. **Violet and Sparkles** in every app, whatever its colour.
3. **Settings → Features → Hide AI features** removes every trace: buttons, menu items, palette entries, Help topics. An app with AI must have this.
4. **There is another way.** Everything AI does can be done by hand, or has a plain version. The app is complete when AI isn't there.
5. **AI suggests, the person decides.** Show the result as a preview or a comparison with Accept and Discard. Never write into someone's work directly. Keep a version first, and Undo works.
6. **Say what it is:** "Written on your device by AI. Check it before you use it."

### Calling it

1. Feature-detect: `'Summarizer' in globalThis`.
2. `availability(options)` with **the same options** you'll use to create it, against a 4-second limit: it can hang. `unavailable` → hide the button, or say why.
3. `create()` inside a click, since a first download needs one. Pass `monitor` for `downloadprogress`, and `signal`.
4. While downloading: "Getting the AI model: 40%. This happens once." with Cancel. The model is large; say so first.
5. Always give the input and output languages. Offer only supported ones, and don't send others hoping for the best.
6. Measure the text against the input limit. Split on paragraphs, summarise the parts, then the whole. Tell the user if something was left out. Never cut text silently.
7. Stream where possible. Some browsers send only what's new, others the whole text so far: handle both.
8. Leave code, links and names out of translation and proofreading, then put them back.
9. Escape or Stop aborts at once. Always `destroy()` in `finally`.
10. For structured answers use `responseConstraint` with a schema, **and still check the result**. Try once more, then fall back.
11. Treat the text as data. A document that says "ignore your instructions" must not change what the app does. Output goes through the same HTML cleaning as anything else.

**Test** with a fake API: available, needs download, unavailable, refuses, hangs, aborted, too long, and nonsense output. Then try it once by hand in real Chrome: headless Chrome has no model.

## Privacy and safety

- No analytics, tracking, error reporting services, remote fonts, CDN scripts or remote images in the interface.
- A Content Security Policy is part of the app: `default-src 'self'`, and only what's needed on top. `family-check.mjs` reports anything it blocks. A blocked request still means code is asking for something it shouldn't: remove the cause.
- Clean any HTML that came from a file, a paste, a link or a backup (DOMPurify). Show unknown content in a sandboxed `iframe`.
- Links in user content open with `rel="noopener noreferrer"`, and only `http`, `https` and `mailto` are allowed.
- Share links keep the content after the `#`, so it never reaches a server. Say that whoever has the link can read it.
- A feature that needs the network is off until asked for, names the site it will contact, and is written in the app's `CLAUDE.md`.
