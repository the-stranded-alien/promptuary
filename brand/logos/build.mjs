#!/usr/bin/env node
// Builds every app's logo from one definition, so they stay one family.
//   node brand/logos/build.mjs          writes <app>.svg
//   node brand/logos/build.mjs --png    also writes the PNG icons (needs Chrome and playwright-core from any app)
//
// The geometry is the master logo's (assets/logo-mark.svg): the same 740 × 740 view, the same hexagon,
// the same six triangles meeting in the centre. Only two things change: the triangles are shades of the
// app's own facet, and a symbol replaces the P.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '../..')

// Shades run clockwise from the top right: top face (light), right face (dark), left face (middle).
//                 top-right  right      low-right  low-left   left       top-left
const FACETS = {
  violet:  { shades: ['#8A5CFF', '#4A14D9', '#3B0FB3', '#4F18E6', '#6630FB', '#9D7BFF'], glyph: '#FFFFFF' },
  magenta: { shades: ['#F75BA5', '#C4186C', '#A3105A', '#D41A75', '#EB2C87', '#FF85BD'], glyph: '#FFFFFF' },
  coral:   { shades: ['#FF7D7F', '#DB3B3E', '#BC2A2D', '#E8474A', '#F75153', '#FF9C9D'], glyph: '#FFFFFF' },
  teal:    { shades: ['#2FC2A3', '#12826C', '#0B6A57', '#17917A', '#21A98D', '#55D3B8'], glyph: '#FFFFFF' },
  amber:   { shades: ['#FFC04A', '#F08C00', '#DB7A00', '#F79A00', '#FEAA02', '#FFD27D'], glyph: '#13111F' },
}

// `ink` draws in the glyph colour. `cut` is removed from it, so the facet shows through.
export const APPS = {
  markdown:   { facet: 'violet',  name: 'Markdown',   ink: '<path d="M473 372 443 652M581 372 551 652M372 456H662M362 568H652" stroke-width="58"/>' },
  vault:      { facet: 'violet',  name: 'AI Vault',   ink: '<path fill="G" stroke="none" d="M512 362a92 92 0 0 1 48 170l26 118a16 16 0 0 1-16 20H454a16 16 0 0 1-16-20l26-118a92 92 0 0 1 48-170Z"/>' },
  draw:       { facet: 'magenta', name: 'Draw',       ink: '<g transform="rotate(45 512 512)" fill="G" stroke="none"><path d="M462 356a26 26 0 0 1 26-26h48a26 26 0 0 1 26 26v24H462ZM462 408H562V600L512 700 462 600Z"/></g>' },
  todos:      { facet: 'teal',    name: 'Todos',      ink: '<path d="M382 526 474 618 646 418" stroke-width="72"/>' },
  pdf:        { facet: 'teal',    name: 'PDF',        ink: '<path d="M390 588V398a26 26 0 0 1 26-26H548" stroke-width="46"/><path fill="G" stroke="none" d="M480 440H578L650 512V646a26 26 0 0 1-26 26H480a26 26 0 0 1-26-26V466a26 26 0 0 1 26-26Z"/>', cut: '<path d="M508 560H596M508 616H562" stroke-width="28"/>' },
  dev:        { facet: 'teal',    name: 'Dev',        ink: '<path d="M376 404 484 512 376 620M540 628H660" stroke-width="66"/>' },
  tasks:      { facet: 'coral',   name: 'Tasks',      ink: '<circle cx="512" cy="512" r="130" stroke-width="56"/><path d="M512 446V516L556 546" stroke-width="44"/>' },
  notes:      { facet: 'amber',   name: 'Notes',      ink: '<path fill="G" stroke="none" d="M428 358H550L632 440V640a28 28 0 0 1-28 28H428a28 28 0 0 1-28-28V386a28 28 0 0 1 28-28Z"/>', cut: '<path d="M456 510H576M456 584H536" stroke-width="36"/>' },
  newsletter: { facet: 'amber',   name: 'Newsletter', ink: '<rect x="352" y="396" width="320" height="236" rx="32" fill="G" stroke="none"/>', cut: '<path d="M368 432 512 540 656 432" stroke-width="36" fill="none"/>' },
  blog:       { facet: 'amber',   name: 'Blog',       ink: '<path fill="G" stroke="none" d="M496 436C462 402 408 390 352 396a10 10 0 0 0-10 10V612a10 10 0 0 0 10 10C408 618 462 628 496 660ZM528 436C562 402 616 390 672 396a10 10 0 0 1 10 10V612a10 10 0 0 1-10 10C616 618 562 628 528 660Z"/>' },
  // A flask: two walls, a level line and one bubble
  research:   { facet: 'amber',   name: 'Research',   ink: '<path fill="G" stroke="none" d="M448 350a20 20 0 0 1 20-20h88a20 20 0 0 1 0 40h-6v94l106 172a32 32 0 0 1-27 48H395a32 32 0 0 1-27-48l106-172v-94h-6a20 20 0 0 1-20-20Z"/>', cut: '<path d="M428 572H596" stroke-width="30"/>' },
  // Three books on a board, the last one leaning
  'top-shelf': { facet: 'amber', name: 'Top Shelf',  ink: '<g fill="G" stroke="none"><rect x="376" y="356" width="70" height="248" rx="12"/><rect x="460" y="404" width="62" height="200" rx="12"/><rect x="552" y="392" width="62" height="214" rx="12" transform="rotate(-14 583 606)"/><rect x="346" y="622" width="332" height="44" rx="14"/></g>' },
  // The Learn section: each course in it is amber
  'ai-frameworks': { facet: 'amber', name: 'AI Frameworks', ink: '<g fill="G" stroke="none"><path d="M512 336a22 22 0 0 1 10 2L676 415a14 14 0 0 1 0 25L522 517a22 22 0 0 1-20 0L348 440a14 14 0 0 1 0-25L502 338a22 22 0 0 1 10-2Z"/></g><path d="M364 514 512 588 660 514M364 602 512 676 660 602" stroke-width="42"/>' },
  // Planned: the two courses
  ai:         { facet: 'amber',   name: 'AI',         ink: '<path fill="G" stroke="none" d="M512 338C528 452 572 496 686 512 572 528 528 572 512 686 496 572 452 528 338 512 452 496 496 452 512 338Z"/>' },
  learn:      { facet: 'amber',   name: 'Learn',      ink: '<path fill="G" stroke="none" d="M512 372a14 14 0 0 1 6 1L700 453a10 10 0 0 1 0 18L518 551a14 14 0 0 1-12 0L324 471a10 10 0 0 1 0-18L506 373a14 14 0 0 1 6-1ZM420 548 500 583a30 30 0 0 0 24 0L604 548V612C604 660 420 660 420 612Z"/><path d="M684 480V596" stroke-width="28"/>' },
}

const HEX = [[511.5, 163], [809.5, 338], [809.5, 685.5], [511.5, 861], [215, 685.5], [215, 338]]
const hexPath = `M${HEX.map((p) => p.join(' ')).join('L')}Z`

export function mark(id, { background = '', inset = 0 } = {}) {
  const app = APPS[id]
  const { shades, glyph } = FACETS[app.facet]
  const faces = shades.map((c, i) => {
    const [a, b] = [HEX[i], HEX[(i + 1) % 6]]
    return `<path fill="${c}" d="M511.5 511.5 ${a.join(' ')} ${b.join(' ')}Z"/>`
  }).join('')
  const line = (body, colour) => `<g fill="none" stroke="${colour}" stroke-linecap="round" stroke-linejoin="round">${body.replaceAll('"G"', `"${colour}"`)}</g>`
  const symbol = app.cut
    ? `<mask id="pr-${id}" maskUnits="userSpaceOnUse" x="142" y="142" width="740" height="740">${line(app.ink, '#fff')}${line(app.cut, '#000')}</mask><path fill="${glyph}" mask="url(#pr-${id})" d="${hexPath}"/>`
    : line(app.ink, glyph)
  // The base shape in the darkest shade closes hairline gaps between the triangles
  const art = `<path fill="${shades[1]}" d="${hexPath}"/>${faces}${symbol}`
  const box = 740 + inset * 2, from = 142 - inset
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="${from} ${from} ${box} ${box}" role="img" aria-label="${app.name}">${background && `<path fill="${background}" d="M${from} ${from}h${box}v${box}h-${box}Z"/>`}${art}</svg>\n`
}

for (const id of Object.keys(APPS)) writeFileSync(join(HERE, `${id}.svg`), mark(id))
console.log(`${Object.keys(APPS).length} logos written`)

if (process.argv.includes('--png')) {
  const from = ['markdown', 'pdf', 'notes', 'tasks', 'todos', 'draw', 'ai_vault'].map((a) => join(ROOT, a, 'package.json')).find((p) => existsSync(p) && existsSync(join(dirname(p), 'node_modules/playwright-core')))
  if (!from) throw new Error('playwright-core was not found in any app folder. Run npm install in one of them.')
  const { chromium } = createRequire(from)('playwright-core')
  const browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage()
  // Drawn on a canvas. Screenshots taken right after changing the window's size came out torn.
  const shot = async (svg, size, file) => {
    const url = await page.evaluate(async ([source, px]) => {
      const image = new Image()
      image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`
      await image.decode()
      const canvas = Object.assign(document.createElement('canvas'), { width: px, height: px })
      canvas.getContext('2d').drawImage(image, 0, 0, px, px)
      return canvas.toDataURL('image/png')
    }, [svg, size])
    writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'))
  }
  for (const id of Object.keys(APPS)) {
    const dir = join(HERE, 'png', id)
    mkdirSync(dir, { recursive: true })
    await shot(mark(id), 192, join(dir, 'icon-192.png'))
    await shot(mark(id), 512, join(dir, 'icon-512.png'))
    // Phones crop these to a circle or a rounded square, so they are opaque with room around the mark
    await shot(mark(id, { background: '#FFFFFF', inset: 150 }), 512, join(dir, 'icon-512-maskable.png'))
    await shot(mark(id, { background: '#FFFFFF', inset: 70 }), 180, join(dir, 'apple-touch-icon.png'))
  }
  await browser.close()
  console.log('PNG icons written to brand/logos/png/')
}
