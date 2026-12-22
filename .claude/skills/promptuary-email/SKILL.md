---
name: promptuary-email
description: Write and build Promptuary newsletter issues and transactional emails (welcome, confirm subscription, release announcements) with the brand's editorial-minimal email style. Covers the table-based 600px HTML template, email-safe colours and fonts, dark-mode handling, and the newsletter voice. Use for any newsletter, email template, release announcement email or newsletter app work.
---

# Promptuary email and newsletter

Style: **editorial minimal** (brand §6). Facet: **amber** (Knowledge), with violet for AI topics. Email clients ignore CSS variables and most modern CSS, so this skill hard-codes the **token values**. That is the one place hex is allowed.

## Template rules

- **600px single column**, table-based layout, inline styles (use a build step: `@react-email/components` or `juice`). `role="presentation"` on layout tables.
- **Fonts:** `Inter, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`. No web-font dependency. Body 16px/1.6, H1 28px/1.2 at weight 800, H2 20px at weight 700.
- **Colours** (from `brand/tokens/tokens.json`):
  - page `#F4F3FA`, card `#FFFFFF`, text `#13111F`, secondary `#35315A`, meta `#57537A`, line `#E3E1F0`;
  - links `#581CF9`;
  - amber accents: text `#8A5300`, fills `#FEAA02` with `#13111F` text.
- **The prism:** a single 4px top rule on the card, as a bulletproof fallback colour `#581CF9` + `background-image: linear-gradient(90deg,#581CF9,#EB2C87,#F75153,#FEAA02)`.
- **Header:** logo PNG (hosted, 32px tall, `alt="Promptuary"`) + "Newsletter" (its full name is Promptuary Newsletter), and the issue number and date in meta grey.
- **Buttons:** bulletproof `<a>` inside a `<td>` with `bgcolor`, padding 12px 20px, radius 8px, bold 15px.
- **Dark mode:** add `<meta name="color-scheme" content="light dark">`. Logo on a transparent background with a light outline variant. Avoid pure-white images, and test in Apple Mail and Gmail dark.
- Images: `width` attributes, `alt` text, never text baked into images. Max total size 100KB so Gmail doesn't clip it.
- **Footer:** "You're getting this because you subscribed at …", a one-click **Unsubscribe** link (also as the `List-Unsubscribe` header), a postal or contact line if required, and links to every Promptuary app.
- Plain-text alternative always.

## Issue structure

1. **Subject:** under 50 characters, concrete. "Draw 1.4: AWS icons and offline templates". Preheader: 40–90 characters that add to the subject, not repeat it.
2. **Opener:** 2–3 sentences, first person, what's in this issue.
3. **What shipped:** per app, the facet-coloured dot + app name, 1–3 bullets taken from the app's `RELEASES` entries, and one screenshot or GIF.
4. **One deep piece:** a skill, prompt or technique ("AI skills, knowledge, dev tools").
5. **Links worth your time:** 3–5, one line each.
6. **Sign-off:** short and human.

## Voice

Same as the brand: plain, specific, generous, no hype. Use "you" and "I/we" naturally. Never use fake urgency. Every claim about privacy has to be true for that app.

## Newsletter app

It exists: `facet/` (Promptuary Newsletter, at news.promptuary.in; the folder keeps its old name). Its Compose page exports this email from an edition (`facet/lib/email.ts`), so change the template there.

Treat it as a Promptuary app: use `promptuary-new-app`, the amber facet, and ECharts for subscriber and open stats (`promptuary-charts`). Store subscriber data only where the user has explicitly chosen a provider. Never collect more than an email address. Double opt-in.

## Pair with

`resend` (if the newsletter sends via Resend: idempotency, webhooks, templates) and `copywriting` (subject lines and openers in the brand voice). Promptuary rules win on any conflict (see `docs/SKILLS.md`).
