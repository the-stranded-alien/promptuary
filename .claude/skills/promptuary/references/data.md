# Data: saving, backup, undo

The promise is "your work stays in your browser, and you won't lose it". Everything here serves that.

Contents: [Where things go](#where-things-go) · [Names](#names) · [Writing safely](#writing-safely) · [Changing the shape](#changing-the-shape) · [Backup file](#backup-file) · [Undo, trash, history](#undo-trash-history) · [Two tabs](#two-tabs) · [Storage section](#storage-section) · [Files on disk](#files-on-disk) · [What each app uses today](#what-each-app-uses-today)

## Where things go

| Data | Store | Why |
|---|---|---|
| Anything the user made: documents, boards, tasks, notes | **IndexedDB** | large, doesn't block typing, holds files |
| Small choices: theme, contrast, open panels | **localStorage** | can be read before the first paint |
| Images and attachments | IndexedDB, as `Blob` | base64 in text is a third bigger and slow |
| Large working files | OPFS | streaming, doesn't fill memory |
| Permission to a disk folder | IndexedDB | handles can't be saved as text |
| Downloaded pages and code | Cache Storage | the service worker's alone. Never user data |
| Cookies | none | |

localStorage holds about 5 MB for the whole site and freezes the page while writing. An app that keeps user work there (Notes, Tasks, AI Vault today) moves it to IndexedDB **when it grows past small text**, not just to match. All three can stay for now: they hold only text. Notes moves if it ever gets images. Show the real limit in Storage (`notes/src/lib/notes.ts`, `spaceUsed`), as `estimate()` reports gigabytes that localStorage can't use.

## Names

- Prefix everything with the app: `notes-theme`, database `notes`. Each app has its own address, but local testing shares `localhost`.
- **Existing names are permanent**, even ugly ones. Draw's `forgeboard-*`, Tasks' `pm-*`, Notes' `tt-theme` and the Newsletter's `facet` database hold real people's work. List every one in the app's `CLAUDE.md`.
- Keep reads and writes in **one module** per app (`db.js`, `storage.ts`). Components never touch storage directly.

## Writing safely

1. Save on every change, about 300–500ms after the last one. No Save button.
2. **Flush at once** on `pagehide` and when the page becomes hidden. A waiting timer won't run. IndexedDB may not finish on the way out, so keep the last unsaved change in localStorage until the database confirms it, and pick it up on the next start (Draw does this).
3. Every access is in `try/catch`. Private windows and full disks throw.
4. **When saving fails, say so and keep the work on screen:** "Couldn't save: this browser's storage is full. Back up now, then delete something you don't need." with a Back up button. Never fail silently.
5. **When reading fails, don't write.** Keep the unreadable value under `<key>-unreadable`, tell the user, offer to download it. Never replace it with an empty list. This is how data is really lost.
6. Check what you read: types, missing fields, unknown ids. Fill gaps with defaults. One bad item mustn't hide the others.
7. Show the state in quiet words: "Saved", "Saving…", "Couldn't save".
8. Ids come from `crypto.randomUUID()`. Times are ISO strings in UTC. A calendar day is `YYYY-MM-DD` in the user's own time zone, never cut out of a UTC time.

## Changing the shape

- Saved data carries a version number. Moving from each version to the next is a small pure function with a test, using real old data as the fixture.
- Copy first, check the copy, then switch. Leave the old data for at least two releases.
- Data from a **newer** version of the app opens read-only with a note. Never guess.
- Moving localStorage to IndexedDB: read old → write new → read back and compare → set a "moved" flag → keep the old keys. Running it twice must be harmless.
- A new address means an empty browser. The old site offers a backup and links to the new one, which offers Restore.

## Backup file

One way in every app: **Back up** downloads a file, **Restore…** reads it.

- Name: `promptuary-<app>-backup-YYYY-MM-DD.zip`, or `.json` when the app has only text.
- Everything the user made, plus their settings. Not caches, not permissions to folders.
- It starts with:

```json
{ "app": "promptuary-notes", "version": 1, "appVersion": "0.3.0", "createdAt": "2026-12-22T10:00:00.000Z", "counts": { "notes": 42 } }
```

`version` is the format's own number. Raise it only when the format changes, and always keep reading the old ones. Existing backups must restore for ever, whatever they look like inside.

**Restore:**
1. Check everything before changing anything. Wrong file: "This is a backup from Todos. Choose one from Notes."
2. Say what's inside: "42 notes from 22 December".
3. Offer **Add to what's here** (the default: keeps the newer copy, never deletes) and, where useful, **Replace everything**, which backs up the current data first.
4. Offer Undo.
5. Treat it as untrusted: size limits, no HTML run, file names cleaned.

Reference: `markdown/src/backup.js` (zip). If someone has real work and hasn't backed up for 30 days, one quiet reminder, as Draw does.

**Test:** back up → empty profile → restore → the same data. This test is required.

## Undo, trash, history

- Every delete has Undo in a toast. Undo puts it back **where it was**: same place, same selection, same links.
- Confirm only what can't be undone. Undo is better than asking "Are you sure?". While a dialog is open, show the message inside it: nothing behind a dialog can be clicked.
- Bigger things go to a Trash for 30 days (Todos has it).
- Editors keep about 30 versions of each document, with a readable comparison. Take one before any large automatic change: AI edits, replace all, restore.
- In text fields, use the browser's own editing so ⌘Z keeps working. Setting `value` from code wipes the undo history.

## Two tabs

People have two tabs open. Without care the older one overwrites the newer.

- After saving, tell the other tabs with `BroadcastChannel('<app>')` (or the `storage` event if the data is in localStorage).
- A tab that hears of a change reloads that item. If the user is typing in it, keep their text and offer a choice; don't swap it under them.
- Save single items, not the whole list, so two tabs editing different things don't clash.
- Settings follow in every open tab at once.
- When both tabs changed the same document, remember what storage held when you last looked. Different now: merge the two against it, then save (`draw/src/lib/sceneMerge.ts`). Do the comparing and saving in one database transaction or one queue.
- Numbers that must be used once (bills) are taken before the work starts, from the newest saved value.
- Undo waits for changes that are still being saved, and undo and redo run one at a time. Otherwise a quick ⌘Z undoes the action before (`tracked` and `inTurn` in `todos/src/useStore.jsx`).
- Note the time when a button is pressed, before reading the database.
- Change one field, not the whole item, in one transaction, and undo the same way (`changeTask` in `todos/src/db.js`).
- Undo in one tab must not bring back or remove what the other did.

## Storage section

Settings → Storage has, in this order:

1. **Space used**, from `navigator.storage.estimate()`, as a bar and words: "103 KB of 10 GB available".
2. **Keep my data.** `navigator.storage.persist()`, asked only when the button is pressed. Then "Protected: the browser won't clear this by itself". If refused, say so and suggest a backup.
3. **Back up** and **Restore…**, with the date of the last backup.
4. The app's own: attachments, downloaded models, trash.
5. **Delete everything…** last, in the danger style. Says what goes, offers a backup, asks once.

Reference: `StoragePanel` in `markdown/src/components/StorageDialog.jsx`.

## Files on disk

For apps that work with files (Markdown, Draw, PDF):

- Use `showOpenFilePicker` and `showDirectoryPicker` where they exist; otherwise an upload field and a download. Both ways are tested.
- Ask for permission again only when the user clicks something.
- Before saving over a file, compare it with what was read. If it changed outside, offer **Keep mine**, **Use the other** or **Keep both**.
- A synced folder never deletes a file on disk because it's missing in the app.

## What each app uses today

| App | User's work | Settings | Other tabs |
|---|---|---|---|
| Markdown | IndexedDB `markdown-workspace` | `markdown-*` | BroadcastChannel |
| Draw | IndexedDB `forgeboard-workspace`, `forgeboard-my-icons` | `forgeboard-*` | BroadcastChannel; a board changed in both is merged by element |
| Todos | IndexedDB `todos-db` | `todos-*` | BroadcastChannel `todos-sync`, `storage` event for settings |
| Newsletter | IndexedDB `facet` | `facet-prefs`, `facet-last-version`, `facet-last-backup`, `facet-backup-asked` | yes |
| PDF | localStorage `pdf-*` (drafts, forms, products, bill number) | `pdf-*` | `storage` event |
| Dev | none: what's pasted stays in the tab's memory, on purpose | `dev-*` | `storage` event for settings |
| Notes | localStorage `notes-list`, `notes-content-<id>` | `tt-theme`, `notes-contrast` | `storage` event |
| Tasks | localStorage `pm-*` | `pm-*` | none |
| AI Vault | localStorage `ai-vault-data` (`-unreadable` for what can't be read) | `ai-vault-prefs`, `ai-vault-last-version`, `ai-vault-last-backup`, `ai-vault-backup-asked` | `storage` event |
| Blog | localStorage `promptuary-blog:library` (saved posts, history) | `promptuary-blog:settings` | `storage` event |
| Research | localStorage `promptuary-research:library` (saved papers, history) | `promptuary-research:settings`, `:last-version`, `:last-backup` | `storage` event |
| Top Shelf | localStorage `promptuary-top-shelf:library` (topics followed, topics opened) | `promptuary-top-shelf:settings`, `:last-version`, `:last-backup` | `storage` event |

Check the code before relying on this table.
