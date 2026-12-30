# Look: identity, shell, Settings, themes, icons, components, copy

Contents: [Logos](#logos) · [Names and titles](#names-and-titles) · [Header](#header) · [Sidebar and footer](#sidebar-and-footer) · [Settings](#settings) · [Themes](#themes) · [Icons](#icons) · [Components](#components) · [Standard features](#standard-features) · [Accessibility and small screens](#accessibility-and-small-screens) · [Words](#words)

## Logos

Every app has its own mark: the Promptuary cube in shades of the app's colour, with a symbol in place of the P. The P with five colours belongs to the hub and to Promptuary as a whole.

| App | Colour | Symbol | File |
|---|---|---|---|
| Promptuary (hub) | all five | P | `assets/logo-mark.svg` |
| Markdown | violet | # | `brand/logos/markdown.svg` |
| AI Vault | violet | keyhole | `brand/logos/vault.svg` |
| Draw | magenta | pencil | `brand/logos/draw.svg` |
| Todos | teal | tick | `brand/logos/todos.svg` |
| PDF | teal | two pages | `brand/logos/pdf.svg` |
| Dev | teal | prompt `>_` | `brand/logos/dev.svg` |
| Tasks | coral | clock | `brand/logos/tasks.svg` |
| Notes | amber | page | `brand/logos/notes.svg` |
| Newsletter | amber | envelope | `brand/logos/newsletter.svg` |
| Blog | amber | open book | `brand/logos/blog.svg` |
| Research | amber | flask | `brand/logos/research.svg` |
| Top Shelf | amber | books on a shelf | `brand/logos/top-shelf.svg` |
| AI Frameworks (part of Learn) | amber | three layers | `brand/logos/ai-frameworks.svg` |
| AI | amber | spark | `brand/logos/ai.svg` |
| Learn | amber | graduation cap | `brand/logos/learn.svg` |

**Never edit these files or draw a new mark by hand.** Change `brand/logos/build.mjs` and run it with `--png`. For a new app: same hexagon, its facet's shades, one solid symbol that still reads at 16px and doesn't look like another app with the same colour. White symbol on violet, magenta, teal and coral; `#13111F` on amber. Look at it at 16, 28 and 112px on white and on `#16142A`.

Copy into the app:

| From `brand/logos/` | To | Used by |
|---|---|---|
| `<app>.svg` | `public/favicon.svg` | tab, and the header lock-up |
| `png/<app>/apple-touch-icon.png` | `public/apple-touch-icon.png` | iPhone and iPad |
| `png/<app>/icon-192.png`, `icon-512.png` | `public/` | manifest, purpose `any` |
| `png/<app>/icon-512-maskable.png` | `public/` | manifest, purpose `maskable` |

Remove leftovers: `favicon.ico`, starter SVGs, and `promptuary-mark.svg` when nothing uses it. Browsers hold on to favicons, so check in a fresh profile.

## Names and titles

| Where | Value | Example |
|---|---|---|
| Browser tab, home | the app's name only | `Notes` |
| Browser tab, inside something | `<page> · <app>` | `Trip to the coast · Notes` |
| `application-name`, `apple-mobile-web-app-title`, manifest `short_name` | the app's name | `Notes` |
| Manifest `name`, `og:site_name` | Promptuary + name: seen where nothing else says who made it | `Promptuary Notes` |
| `og:title` on the home page | what it does | `Promptuary Notes: private notes in your browser` |
| Header lock-up | **Promptuary** Notes | |
| In sentences inside the app | the app's name | `Notes was updated.` |

Never put "app", a slogan or a version in the tab. A useful state may go first, such as a running timer: `12:41 · Tasks`. Content pages keep good titles for search engines: `<post title> · Blog`, with the longer wording in `description` and `og:title`.

```html
<html lang="en" data-facet="amber">
<title>Notes</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="application-name" content="Notes">
<meta name="apple-mobile-web-app-title" content="Notes">
<meta property="og:site_name" content="Promptuary Notes">
<meta name="theme-color" content="#FFFFFF">  <!-- the header's surface; update it when the theme changes -->
```

## Header

One bar, the same in every app.

- **56px** (`--header-h`) plus a 1px `--border` line. Stays in place while the page scrolls. `--bg-header` with blur, or solid `--surface`.
- A **2px prism line** along the top edge. That is the screen's one use of the prism.
- Three-column grid, `auto minmax(0,1fr) auto`, so nothing can overlap. 16px side padding, 12px on phones.
- **Left:** the sidebar button if there is one, then the lock-up: the app's mark at 28px, 9px gap, `Promptuary` at 16px/700/−0.03em in `--text-1`, then the app's name at 16px/500 in `--accent-ink`. It links to the app's home and is labelled `Promptuary Notes, home`. Under 480px show the mark and the app's name only.
- **Middle:** the app's own thing: views, search, or the open document's name.
- **Right, always in this order:** the app's main actions · search or palette · full screen · theme · high contrast (optional, it's also in Settings) · **Settings** · **Help**. Leave out what the app doesn't have; never change the order. Under 760px everything except the main action, Settings and Help moves to a More menu.
- Icon buttons: 32 × 32 target, 18px icon, round hover (`--icon-hover-bg`), `aria-label`, and a tooltip with the same words. On touch screens the target grows to 40.

## Sidebar and footer

- Sidebar 240–260px, `--surface`, 1px line, can be hidden, remembers its state. Rows 36px, radius 8. The selected row: `--accent-soft` background, `--accent-ink` text, `aria-current`. On phones it's a drawer with a backdrop; it closes on Escape and gives focus back.
- At the bottom of the sidebar (or the page): lock icon + "Runs on your device. Nothing is uploaded." and a link, "More Promptuary apps", to `https://promptuary.in`. Say only what's true: an app with one networked feature names it.

## Settings

The same dialog everywhere, as in `markdown/src/components/SettingsDialog.jsx`.

- **760px** wide, up to 540px tall (`min(760px, 100vw - 32px)`), radius 18, `--shadow-xl`. Title row "Settings" at 16px/700 with "Saved in this browser." under it and a round close button.
- **180px side list** of sections, each with an icon; the panel beside it scrolls and is a labelled region. Under 640px the list becomes a row that scrolls sideways.
- Changes apply **at once**. No Save button. (Text that must be valid is checked when you leave the field.)
- Remembers nothing about the last section, except when a link opens a certain one: "Update available" opens Versions.

Sections, in this order. Leave out what doesn't apply, and put the app's own sections after Appearance:

| Section | Holds |
|---|---|
| **Workspace** | What opens at start, defaults for new things |
| **Appearance** | Theme cards, additional themes, default theme, compact layout. High contrast, in an app without the next section |
| **Accessibility** | High contrast, reduce motion and reduce transparency, each System, On or Off. Leave one out when the app has nothing for it to change. Content apps and courses have this section; tools get it when they are next worked on |
| *the app's own* | Draw: Canvas, Library. Tasks: Timer, Sound. Newsletter: Your view. Blog: Reading |
| **Features** | One switch per optional feature: Hide AI features, Show tips, Lite mode |
| **Storage** | Space used, Keep my data, Back up, Restore, Delete everything |
| **App** | Install, or how to install in this browser |
| **Versions** | This version, and what changed in each one |
| **About** | Mark, name, version, what it does in two sentences, source, other apps |

About is always last. Shortcuts live in Help, not in Settings.

A setting is a row: label (13px/600), one sentence saying what it does (12.5px, `--text-3`), and the control on the right. A switch is a real checkbox or `role="switch"`. A choice of two or three is a segmented control (`radiogroup`); more is `PickerDropdown`. When the same setting is also offered inside a feature, both use one component and one value.

## Themes

| Set | Themes | Who |
|---|---|---|
| Base | System, Light, Dark, and High contrast on top of any of them | every app |
| Reading | Sepia (Paper in the Newsletter) | apps for reading or writing, and the courses |
| Additional, behind a switch | Ocean, Forest, Sun, Monokai, Nord, Solarized, Marble, Neon (pink, blue, green, purple, rainbow) | level 3 |

- A new visitor gets **System**. An existing visitor keeps what they had.
- The model is `markdown/src/themes.js`: a list of `{ id, label, dark, classes, extra }` and helpers. Todos (`todos/src/themes.js`) is a working port.
- Theme names mean the same colours in every app. Before a third app gets the additional themes, move them to one shared file, `brand/tokens/themes.css`, and have all three use it. Don't make a third copy.
- A theme overrides the **whole** token set, including status colours, code, icon slots and shadows. It must pass 4.5:1 for text, alone and with high contrast.
- Classes go on `<html>`: `.dark`, `.theme-<id>`, `.high-contrast`; `data-facet` stays. Dark-based themes also carry `.dark`.
- **No flash.** A small script in `<head>` sets the class before the first paint, reading the saved choice in `try/catch`:

```html
<script>try{var t=localStorage.getItem('notes-theme')||'system',d=document.documentElement.classList;
if(t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))d.add('dark');
if(localStorage.getItem('notes-contrast')==='high'||matchMedia('(prefers-contrast: more)').matches)d.add('high-contrast')}catch(e){}</script>
```

(The key names above are an example. Use the keys the app already has.)

- The header button switches light and dark, and says what it will do: "Switch to dark theme". With additional themes on, it steps through them.
- Switching uses View Transitions, unless motion is reduced.
- Pickers show a small live preview of each theme, not just a name.

**Style.** Tools are flat and calm: `--surface` cards, 1px lines, `--shadow-sm`, one accent. No gradients or glass behind work. The looks on the hub (Brutal, Glass, Retro) and on the Blog are theirs alone. Radius: 6 chips, 8 inputs and buttons, 12 cards and menus, 18 dialogs, 28 hero cards. Spacing on the 4px grid. Body text 14px in tools, 16–18px for reading.

## Icons

IconPark only, through the app's `icons` file (from `brand/templates/icons.jsx`). Never import `@icon-park/react` or another set in a component. No emoji as icons. The app's logo is not an icon: use the image.

**One meaning, one icon, in every app** (names as exported by the wrapper):

| Action | Icon | | Action | Icon |
|---|---|---|---|---|
| Settings | `Settings` (SettingTwo) | | AI, always violet | `Sparkles` (Magic) |
| Help | `Help` | | Private, on this device | `Lock` |
| Search | `Search` | | Undo, redo | `Undo`, `Redo` |
| Light, dark | `Sun`, `Moon` | | Copy | `Copy` |
| New | `Plus` | | Share | `Share` |
| Edit, rename | `Pencil` | | Favourite | `Star` |
| Delete | `Trash` (Delete) | | Folder, file | `Folder`, `File` |
| Close | `X` (Close) | | More actions | `More` |
| Download, back up | `Download` | | Open, restore | `Upload` |
| Done | `Check` | | Chart, stats | `Chart` |

- 16px and up are multi-colour; smaller ones are two-tone in light themes and filled in dark. The wrapper decides.
- `UnorderedList` in IconPark draws **numbers**. Use `ListTwo` for bullets and `ListNumbers` for numbers.
- Avoid IconPark icons that use masks in prerendered pages: their ids are random, so the page and the script disagree.
- CSS that styles `svg` inside a button must leave out `.i-icon`, or icons lose their colours. A colour of `rgb(10, 11, 1–4)` on screen means a slot has no brand colour.

## Components

Build once per app, use everywhere. Markdown's versions are the reference (`markdown/src/components/`).

| Piece | Rules |
|---|---|
| Button | 32–36px tall, radius 8. One primary per view: flat `--accent` with `--on-accent`. Danger in `--danger`. Labels are verbs |
| Menu | `role="menu"`, arrows, Home and End, type to find, Escape returns focus, stays on screen, one open at a time |
| Dropdown, date picker | `Select` and `DayPicker` from `brand/templates/pickers/`, never `<select>` or a browser date, time or colour field. Reference: Top Shelf. Rules in the `promptuary-ui` skill |
| Dialog | `role="dialog"`, `aria-modal`, named, focus kept inside and given back, Escape and backdrop close the top one only. Reference: `useDialogKeys.js` |
| Confirm, ask for text | `askConfirm()`, `askText()`. The dangerous button names the action ("Delete 3 notes") and Cancel has focus |
| Toast | bottom centre, `role="status"`, one line and at most one action. Undo stays 8 seconds, or until dismissed for anything big |
| Tooltip | `data-tooltip`, or a portal inside anything that scrolls. After a short wait on hover, at once on keyboard focus. Same words as the label, plus the shortcut |
| Empty state | icon tile, title, one helpful sentence, the action that fills it |
| Field | visible label, hint, error under it in words. Never only a red border |
| Loading | a skeleton in the final shape. A progress bar with a Stop button for anything over two seconds |
| List | works with thousands of rows. Say how many. Selection shows a bar of actions |

**Motion:** 120–200ms for feedback, up to 320ms for things that appear. Fade with a 12px rise. Animate `transform` and `opacity` only. Nothing loops for decoration. With reduced motion everything appears at once.

## Standard features

- **Command palette, ⌘K / Ctrl K.** Every action in the app, the user's own things, and Settings sections. Best match first, recent items when empty, shortcuts at the right.
- **Shortcuts, `?`.** Grouped, with ⌘ on Mac and Ctrl elsewhere. Never fires while typing. Don't take over browser shortcuts such as ⌘T, ⌘W, ⌘L or ⌘N.
- **Help.** Searchable, by task: Getting started, the app's areas, Storage and backup, Settings, Shortcuts. Each answer can open the feature it describes. The words match the buttons.
- **What's new.** After an update, one quiet card with the version's notes and "Show me". Shown once, never to a first-time visitor. All versions stay in Settings → Versions.
- **First run.** The app opens ready to use, with one real example that can be deleted. A tour is offered, never forced. No sign-up, no cookie banner.
- **Search** finds as you type, ignores case and accents, marks the match, and says what to try when nothing is found.
- **Selection, drag and drop, paste** work where a person would try them, always with a keyboard way to do the same.

## Accessibility and small screens

- No axe violations in any theme, with or without high contrast, with dialogs open too.
- One `main`, one `h1` (it can be visually hidden), landmarks with names, headings in order.
- Everything works by keyboard. Focus is always visible: 2px `--accent`, offset 2px. A "Skip to content" link on content sites.
- Text 4.5:1, boundaries of controls 3:1. Colour is never the only sign.
- Icons are `aria-hidden`; the button has the name. If a button shows text, its label must contain that text.
- Check 320, 390, 768, 900, 1100, 1280 and 1440. No sideways scrolling, nothing overlapping, dialogs scroll inside.
- Inputs are at least 16px on phones, so iPhones don't zoom. Use `dvh`, and leave room for the notch and the keyboard.
- Text can be 200% bigger without losing anything.

## Words

Follow `promptuary-brand`. In short: sentence case, plain words, verbs on buttons, British spelling in Promptuary's own writing (colour, favourite). Change an app as a whole or not at all, never half. Names in code and saved data keep their spelling.

| Say | Not |
|---|---|
| Back up / Restore | Export data / Import data |
| Delete | Remove, clear, erase |
| Settings | Preferences, options |
| Apps | Tools (when talking about Promptuary's apps) |
| Turn on / Turn off | Enable / Disable |
| Runs on your device. Nothing is uploaded. | Secure, encrypted, safe |

A mistake message says what happened, that the work is safe if it is, and what to do next.
