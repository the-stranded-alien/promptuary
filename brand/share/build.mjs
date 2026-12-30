#!/usr/bin/env node
// Draws the picture that shows when someone shares a Promptuary link (1200 × 630), one per app and one for the hub.
//   node brand/share/build.mjs            writes brand/share/<id>.png
//   node brand/share/build.mjs --copy     also copies each to website/share/ and to the apps that use it
//
// Needs Chrome, and playwright-core from any app. Logos come from brand/logos/, colours from brand/tokens/tokens.json.
// The Newsletter draws its own (facet/public/og/), so only its hub page uses this one.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '../..')
const { apps, facets } = JSON.parse(readFileSync(join(ROOT, 'brand/tokens/tokens.json'), 'utf8'))

// One short line each. `to` is where the app keeps the files it serves as they are.
const CARDS = {
  hub:        { line: 'AI skills, knowledge and dev tools' },
  markdown:   { line: 'Write, preview and present', to: 'markdown/public' },
  vault:      { line: 'Prompts, skills and commands to reuse', to: 'ai_vault/public' },
  draw:       { line: 'Architecture diagrams in your browser', to: 'draw/public' },
  todos:      { line: 'A private to-do list that plans your day', to: 'todos/public' },
  pdf:        { line: 'Every PDF tool, on your device', to: 'pdf/public' },
  dev:        { line: 'Developer tools that keep your data private', to: 'dev/public' },
  tasks:      { line: 'A focus timer with a task list', to: 'tasks/public' },
  notes:      { line: 'Quick notes that stay on your device', to: 'notes/public' },
  newsletter: { line: 'Engineering and AI reading, every day' },
  blog:       { line: 'Technical deep dives, with code and sources', to: 'blogs/public' },
  research:   { line: 'The papers that matter, in plain words', to: 'research/public' },
  'top-shelf': { line: 'Everything buzzing in AI', to: 'top-shelf/public' },
  ai:         { line: 'A free course on AI and data science', to: 'ai/site' },
  learn:      { line: 'A free course on software engineering', to: 'learn/site' },
  'ai-frameworks': { line: 'A free course on building AI agents', to: 'ai-frame/web/static' },
}

const data = (file, type) => `data:${type};base64,${readFileSync(join(ROOT, file)).toString('base64')}`
const inter = data('website/fonts/inter.woff2', 'font/woff2')

function html(id) {
  const app = apps[id], { hex, fill = hex, onFill: ink } = facets[app.facet]
  return `<!doctype html><style>
@font-face { font-family: Inter; src: url(${inter}) format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0 }
body { width: 1200px; height: 630px; padding: 72px; background: ${fill}; color: ${ink}; font-family: Inter; display: grid; grid-template-columns: 1fr 320px; gap: 56px; align-items: center; }
small { font-size: 32px; font-weight: 700; }
h1 { font-size: ${app.name.length > 11 ? 92 : 120}px; line-height: 1; font-weight: 850; letter-spacing: -.045em; margin: 20px 0 26px; }
p { font-size: 42px; line-height: 1.25; font-weight: 550; text-wrap: balance; }
b { display: inline-block; margin-top: 40px; padding: 12px 22px; border: 4px solid #13111F; border-radius: 16px; background: #FFFFFF; color: #13111F; font-size: 28px; font-weight: 700; }
div.logo { width: 320px; height: 320px; padding: 40px; border: 5px solid #13111F; border-radius: 40px; background: #FFFFFF; box-shadow: 14px 14px 0 #13111F; }
img { width: 100%; height: 100%; display: block; }
</style><main>${id === 'hub' ? '' : '<small>Promptuary</small>'}<h1>${app.name}</h1><p>${CARDS[id].line}</p><b>${app.domain}</b></main><div class="logo"><img src="${data(app.logo, 'image/svg+xml')}"></div>`
}

const from = ['markdown', 'pdf', 'notes', 'tasks', 'todos', 'draw', 'ai_vault'].map((a) => join(ROOT, a, 'package.json')).find((p) => existsSync(p) && existsSync(join(dirname(p), 'node_modules/playwright-core')))
if (!from) throw new Error('playwright-core was not found in any app folder. Run npm install in one of them.')
const browser = await createRequire(from)('playwright-core').chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const id of Object.keys(CARDS)) {
  await page.setContent(html(id))
  const fits = await page.evaluate(async () => { await document.fonts.ready; await document.images[0].decode(); const m = document.querySelector('main'); return m.scrollWidth <= m.clientWidth && m.offsetHeight <= 520 })
  if (!fits) throw new Error(`The words for ${id} don't fit`)
  await page.screenshot({ path: join(HERE, `${id}.png`) })
}
await browser.close()
console.log(`${Object.keys(CARDS).length} share pictures drawn`)

if (process.argv.includes('--copy')) {
  mkdirSync(join(ROOT, 'website/share'), { recursive: true })
  for (const [id, { to }] of Object.entries(CARDS)) {
    copyFileSync(join(HERE, `${id}.png`), join(ROOT, 'website/share', `${id}.png`))
    if (to && existsSync(join(ROOT, to))) copyFileSync(join(HERE, `${id}.png`), join(ROOT, to, 'share.png'))
  }
  console.log('Copied to the hub and the apps')
}
