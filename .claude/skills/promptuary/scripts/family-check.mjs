#!/usr/bin/env node
// Opens Promptuary apps in real Chrome and measures the things that make them look like one family.
//   node .claude/skills/promptuary/scripts/family-check.mjs                    every live app
//   node .claude/skills/promptuary/scripts/family-check.mjs notes tasks        some live apps
//   node .claude/skills/promptuary/scripts/family-check.mjs notes=http://127.0.0.1:4173    a local build
//   add --shots <folder> to save a screenshot of each app and of its Settings
//
// Exit code 1 when something is off. It only opens pages and Settings: it types nothing and saves nothing,
// and each app gets a fresh profile. Three pages at a time, so it doesn't slow the machine down.
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../../..')
const apps = JSON.parse(readFileSync(join(ROOT, 'brand/tokens/tokens.json'), 'utf8')).apps
const args = process.argv.slice(2), at = args.indexOf('--shots')
const shots = at >= 0 ? resolve(args.splice(at, 2)[1]) : null
if (shots) mkdirSync(shots, { recursive: true })
const asked = args.length ? args : Object.keys(apps).filter((k) => k !== 'hub' && apps[k].status !== 'planned')
const jobs = asked.map((a) => { const [key, url] = a.split(/=(.*)/); if (!apps[key]) { console.error(`Unknown app: ${key}`); process.exit(2) } return { key, app: apps[key], url: url || `https://${apps[key].domain}/` } })

const home = ['pdf', 'notes', 'tasks', 'todos', 'ai_vault', 'markdown', 'draw'].map((d) => join(ROOT, d)).find((d) => existsSync(join(d, 'node_modules/playwright-core')))
if (!home) { console.error('playwright-core was not found in any app folder. Run npm install in one of them.'); process.exit(2) }
const { chromium } = createRequire(join(home, 'package.json'))('playwright-core')
const browser = await chromium.launch({ channel: 'chrome' })
const squash = (t) => t.replace(/\s+/g, '')

async function check({ key, app, url }) {
  const problems = [], facts = []
  // One cause can log hundreds of lines, so addresses are cut to their host and repeats are counted
  const errors = new Map(), log = (t) => { const k = t.replace(/https?:\/\/([^/\s'"]+)[^\s'"]*/g, '$1').slice(0, 150); errors.set(k, (errors.get(k) ?? 0) + 1) }
  const want = (ok, text) => { if (!ok) problems.push(text) }
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  page.on('pageerror', (e) => log(`error on the page: ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && log(`console: ${m.text()}`))
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 20000 })
    await page.locator('header').first().waitFor({ timeout: 10000 })
    await page.waitForTimeout(1200)
    const m = await page.evaluate(async () => {
      const root = document.documentElement, header = document.querySelector('header')
      const get = async (u) => { try { const r = await fetch(u); return r.ok ? await r.text() : '' } catch { return '' } }
      const link = document.querySelector('link[rel=icon][type="image/svg+xml"], link[rel=icon][href*=".svg"]')
      const manifest = document.querySelector('link[rel=manifest]')
      let man = null
      try { man = manifest && JSON.parse(await get(manifest.href)) } catch { /* reported as missing */ }
      const probe = document.createElement('i'); probe.style.color = 'var(--accent)'; document.body.append(probe)
      const accent = getComputedStyle(probe).color; probe.remove()
      // Draw's canvas engine draws its own toolbar (.excalidraw), which isn't ours to change.
      return {
        title: document.title, facet: root.dataset.facet, accent, lang: root.lang,
        header: header && Math.round(header.getBoundingClientRect().height),
        icon: link ? await get(link.href) : '', apple: !!document.querySelector('link[rel=apple-touch-icon]'),
        siteName: document.querySelector('meta[property="og:site_name"]')?.content,
        manifest: man && { name: man.name, short: man.short_name, icons: (man.icons ?? []).length, maskable: (man.icons ?? []).some((i) => /maskable/.test(i.purpose ?? '')) },
        worker: !!(await navigator.serviceWorker?.getRegistration().catch(() => null)),
        main: document.querySelectorAll('main').length, h1: document.querySelectorAll('h1').length,
        overflow: root.scrollWidth - innerWidth,
        nativeTips: [...document.querySelectorAll('button[title], a[title]')].filter((e) => !e.closest('.excalidraw')).length,
        unlabelled: [...document.querySelectorAll('button, a[href]')].filter((e) => e.offsetParent && !e.closest('.excalidraw') && !e.textContent.trim() && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby') && !e.querySelector('img[alt]:not([alt=""])')).length,
        blankIcons: [...document.querySelectorAll('svg *')].filter((e) => { const s = getComputedStyle(e); return /^rgb\(10, 11, [1-4]\)$/.test(s.fill) || /^rgb\(10, 11, [1-4]\)$/.test(s.stroke) }).length,
      }
    })
    const name = app.name
    want(m.title === name || m.title.endsWith(` · ${name}`), `tab title is “${m.title}”, should be “${name}” (or “<page> · ${name}”)`)
    want(m.facet === app.facet, `data-facet is ${m.facet}, should be ${app.facet}`)
    want(m.header === 56 || m.header === 57, `header is ${m.header}px, should be 56px plus a 1px line`)
    want(squash(m.icon) === squash(readFileSync(join(ROOT, app.logo), 'utf8')), `the favicon is not ${app.logo}`)
    want(m.apple, 'no apple-touch-icon')
    want(m.siteName === `Promptuary ${name}`, `og:site_name is ${m.siteName ? `“${m.siteName}”` : 'missing'}, should be “Promptuary ${name}”`)
    want(m.manifest, 'no web app manifest')
    if (m.manifest) {
      want(m.manifest.name === `Promptuary ${name}` && m.manifest.short === name, `manifest names are “${m.manifest.name}” / “${m.manifest.short}”, should be “Promptuary ${name}” / “${name}”`)
      want(m.manifest.maskable, 'the manifest has no maskable icon')
    }
    want(m.worker, 'no service worker, so it does not open offline')
    want(m.main === 1, `${m.main} main landmarks, should be 1`)
    want(m.h1 >= 1, 'no h1')
    want(m.overflow <= 0, `the page scrolls sideways by ${m.overflow}px at 1280`)
    want(!m.nativeTips, `${m.nativeTips} controls use title= for a tooltip`)
    want(!m.unlabelled, `${m.unlabelled} icon buttons or links have no name`)
    want(!m.blankIcons, `${m.blankIcons} icon parts have no brand colour`)
    if (shots) await page.screenshot({ path: join(shots, `${key}.png`) })

    // Settings: the same dialog everywhere
    const open = page.locator('header').getByRole('button', { name: /^settings/i }).first()
    if (!(await open.count())) problems.push('no Settings button in the header')
    else {
      const names = await page.evaluate(() => [...document.querySelectorAll('header button')].filter((e) => e.offsetParent).map((e) => e.getAttribute('aria-label') ?? e.textContent.trim()))
      const end = names.slice(-2)
      want(/^settings/i.test(end[0] ?? '') && /^help/i.test(end[1] ?? ''), `the header should end with Settings, then Help (it ends with ${end.map((n) => `“${n.slice(0, 40)}”`).join(', ')})`)
      await open.click({ timeout: 4000 })
      const dialog = page.locator('[role=dialog], dialog[open]').last()
      await dialog.waitFor({ timeout: 4000 })
      await page.waitForTimeout(400)
      const s = await dialog.evaluate((d) => ({ width: Math.round(d.getBoundingClientRect().width), radius: getComputedStyle(d).borderRadius, labelled: !!(d.getAttribute('aria-label') || d.getAttribute('aria-labelledby')), sections: [...d.querySelectorAll('nav button, nav a, [role=tab]')].map((e) => e.textContent.trim()) }))
      facts.push(`Settings ${s.width}px: ${s.sections.join(', ') || 'one page, no sections'}`)
      want(s.width === 760, `Settings is ${s.width}px wide, should be 760px`)
      want(s.radius === '18px', `Settings corners are ${s.radius}, should be 18px`)
      want(s.labelled, 'the Settings dialog has no name')
      const gone = ['Appearance', 'Storage', 'Versions', 'About'].filter((x) => !s.sections.includes(x))
      want(!gone.length, `Settings has no section called ${gone.join(', ')}`)
      want(s.sections.at(-1) === 'About', `About is not the last section in Settings`)
      if (shots) await page.screenshot({ path: join(shots, `${key}-settings.png`) })
      await page.keyboard.press('Escape')
      await page.waitForTimeout(400)
      want(!(await page.locator('[role=dialog]:visible, dialog[open]').count()), 'Escape does not close Settings')
    }
    await page.setViewportSize({ width: 390, height: 800 })
    await page.waitForTimeout(300)
    const phone = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    want(phone <= 0, `the page scrolls sideways by ${phone}px on a phone`)
    if (shots) await page.screenshot({ path: join(shots, `${key}-phone.png`) })
  } catch (e) { problems.push(`stopped: ${e.message.split('\n')[0].slice(0, 160)}`) }
  for (const [text, n] of errors) problems.push(n > 1 ? `${text} (${n} times)` : text)
  await context.close()
  return { key, url, problems, facts }
}

const results = []
await Promise.all(Array.from({ length: 3 }, async () => { for (let job; (job = jobs.shift());) results.push(await check(job)) }))
await browser.close()
for (const { key, url, problems, facts } of results.sort((a, b) => a.problems.length - b.problems.length)) {
  console.log(`\n${problems.length ? '✘' : '✔'} ${key}  ${url}${problems.length ? `  ${problems.length} to fix` : ''}`)
  for (const f of facts) console.log(`    ${f}`)
  for (const p of problems) console.log(`  ✘ ${p}`)
}
process.exit(results.some((r) => r.problems.length) ? 1 : 0)
