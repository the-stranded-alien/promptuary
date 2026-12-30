#!/usr/bin/env node
// Read-only scorecard: how close is an app's source to the Promptuary standard?
//   node .claude/skills/promptuary/scripts/audit.mjs notes       one app (its key or its folder)
//   node .claude/skills/promptuary/scripts/audit.mjs all         every app, as one table
//   add --json for machine-readable output
//
// It looks for evidence in the source, so a ✔ means "it's there", not "it works well". Use
// family-check.mjs and the app's own browser tests for that. It changes nothing.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../../..')
const args = process.argv.slice(2), json = args.includes('--json'), want = args.find((a) => !a.startsWith('--'))
const registry = JSON.parse(readFileSync(join(ROOT, 'brand/tokens/tokens.json'), 'utf8')).apps
const apps = Object.entries(registry).filter(([key, a]) => a.folder && key !== 'hub')
const chosen = want === 'all' ? apps : apps.filter(([key, a]) => key === want || a.folder === want?.replace(/\/$/, ''))
if (!chosen.length) { console.error(`Usage: audit.mjs <${apps.map(([k]) => k).join(' | ')} | all> [--json]`); process.exit(1) }

const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'out', 'out-test', 'coverage', 'test-results', 'resources', 'content', 'fonts', 'app-icons', 'aws-icons', 'cloud-icons', 'icon-packs', '.claude', 'docs'])
const CODE = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.mts', '.html', '.css', '.json', '.webmanifest'])
const read = (p) => { try { return readFileSync(p, 'utf8') } catch { return '' } }
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const p = join(dir, name), st = statSync(p)
    if (st.isDirectory()) walk(p, out)
    else if (CODE.has(extname(name)) && st.size < 1_500_000 && name !== 'package-lock.json' && !name.endsWith('.tsbuildinfo')) out.push(p)
  }
  return out
}
const git = (dir, ...a) => { try { return execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() } catch { return '' } }
// Todos adds .theme-scope to the light set, for its theme previews (said at the top of its copy)
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(':root, .theme-scope {', ':root {').replace(/\s+/g, '')

function audit([key, app]) {
  const dir = join(ROOT, app.folder)
  if (!existsSync(dir)) return { key, app, rows: [['Setup', 'folder exists', false, dir]] }
  const files = walk(dir)
  const isTest = (p) => /\.(test|spec)\.|[/\\](tests?|e2e)[/\\]|browser-smoke/.test(relative(dir, p))
  const src = files.filter((p) => !isTest(p)), tests = files.filter(isTest)
  const code = src.filter((p) => !['.json', '.css'].includes(extname(p))).map((p) => [relative(dir, p), read(p)])
  const css = src.filter((p) => extname(p) === '.css').map(read).join('\n')
  const has = (re) => code.find(([, t]) => re.test(t))?.[0]
  const pkg = JSON.parse(read(join(dir, 'package.json')) || '{}'), deps = { ...pkg.dependencies, ...pkg.devDependencies }
  const rows = [], add = (area, name, ok, note = '') => rows.push([area, name, ok, note])
  const seen = (area, name, re) => { const f = has(re); add(area, name, !!f, f || 'not found') }
  const content = app.kind === 'content'
  // The folder that is published as it is: public/ in most apps, the whole page in a course
  const pub = ['site', 'web/static'].find((f) => app.kind === 'course' && existsSync(join(dir, f, 'index.html'))) ?? 'public'

  // ---- Identity
  const head = [has(/<title>/), 'src/app/layout.tsx', 'app/layout.tsx', 'lib/taxonomy.ts'].filter(Boolean).map((f) => read(join(dir, f))).join('\n')
  const titles = [...head.matchAll(/<title>([^<]+)<\/title>|title:\s*(?:\{[^}]*default:\s*)?["'`]([^"'`]+)["'`]|SITE_NAME\s*=\s*["']([^"']+)/g)].map((m) => m[1] || m[2] || m[3])
  const plain = titles.filter((t) => !t.includes(': ')) // “Promptuary Notes: what it does” is usually the link preview's title
  const branded = (plain.length ? plain : titles).filter((t) => /promptuary/i.test(t))
  add('Identity', `tab title is “${app.name}”, without Promptuary`, titles.length ? !branded.length : null, titles.length ? titles.slice(0, 2).join(' | ') : 'title not found: check in a browser')
  const mark = strip(read(join(ROOT, app.logo)))
  const icons = [`${pub}/favicon.svg`, 'app/icon.svg', 'src/app/icon.svg'].filter((f) => existsSync(join(dir, f)))
  add('Identity', 'own logo as the favicon', icons.some((f) => strip(read(join(dir, f))) === mark), icons[0] ? `${icons[0]} is not ${app.logo}` : 'no SVG favicon')
  add('Identity', `data-facet="${app.facet}"`, code.some(([, t]) => new RegExp(`data-facet=["']${app.facet}["']`).test(t)))
  add('Identity', `CNAME is ${app.domain}`, read(join(dir, pub, 'CNAME')).trim() === app.domain)
  const manifest = has(/"?display"?:\s*["']standalone["']/) || files.map((p) => relative(dir, p)).find((f) => /manifest\.(webmanifest|ts)$/.test(f))
  add('Identity', 'web app manifest', !!manifest, manifest || 'missing')

  // ---- Look
  const tokenFile = files.find((p) => basename(p) === 'promptuary.css')
  add('Look', 'brand tokens are the current copy', tokenFile ? strip(read(tokenFile)) === strip(read(join(ROOT, 'brand/tokens/promptuary.css'))) : false, tokenFile ? relative(dir, tokenFile) : 'promptuary.css not found')
  add('Look', 'high contrast', /high-contrast/.test(css))
  add('Look', 'reduced motion', /prefers-reduced-motion/.test(css))
  add('Look', 'fonts are self-hosted', !code.some(([, t]) => /fonts\.(googleapis|gstatic)\.com/.test(t)) && !/fonts\.googleapis/.test(css))
  const direct = code.filter(([f, t]) => /from ["'](lucide-react|react-icons|@heroicons|@icon-park\/react)/.test(t) && !/icons\.[jt]sx?$/.test(f))
  add('Look', 'icons only through the wrapper', !direct.length, direct.map(([f]) => f).slice(0, 2).join(', '))
  const native = code.filter(([, t]) => /(?:window\.|[^.\w])(?:alert|confirm)\(\s*["'`]/.test(t))
  add('Look', 'no browser dialogs', !native.length, native.map(([f]) => f).slice(0, 2).join(', '))

  const own = code.filter(([, t]) => /<select\b|\btype=\{?["'](?:date|time|month|week|datetime-local|color)["']/.test(t))
  add('Look', 'own dropdowns and date pickers', !own.length, `${own.length} files: ${own.map(([f]) => f).slice(0, 2).join(', ')}`)

  // ---- Shell
  const settings = code.filter(([f]) => /settings|sections|storage(panel|section)|kit\/shell/i.test(f)).map(([, t]) => t).join('\n')
  const sections = ['Appearance', 'Storage', 'Versions', 'About'].filter((s) => !new RegExp(`(label|title)[:=]\\s*["']${s}["']|\\["[a-z]+", "${s}"`).test(settings))
  add('Shell', 'the standard Settings sections', !sections.length, sections.length ? `missing: ${sections.join(', ')}` : '')
  seen('Shell', 'command palette or search (⌘K)', /CommandPalette|<Palette|metaKey[^\n]*["']k["']|["']k["'][^\n]*metaKey/i)
  const keys = code.find(([f]) => /shortcuts/i.test(basename(f)))?.[0] || has(/Shortcuts(Dialog|Sheet|Modal)|const SHORTCUTS\b|(label|title):\s*["'](Keyboard )?[Ss]hortcuts["']|<h3>Shortcuts</)
  add('Shell', 'shortcuts listed in the app', !!keys, keys || 'not found')
  seen('Shell', 'link to the other apps', /https:\/\/promptuary\.in/)

  // ---- Data
  const undo = has(/label:\s*["']Undo["']|>Undo</)
  add('Data', 'Undo after a delete', content && !undo ? null : !!undo, undo || 'not found')
  seen('Data', 'back up and restore', /createBackup|makeBackup|exportBackup|readBackup|restoreBackup|backup\.zip/i)
  seen('Data', 'asks to keep storage', /storage\??\.persist\b|\.persist\?\.\(/)
  seen('Data', 'shows storage used', /spaceUsed|storage\??\.estimate|\.estimate\?\.\(/)
  seen('Data', 'stays in step between tabs', /BroadcastChannel|addEventListener\(["']storage["']/)

  // ---- Browser and AI
  const worker = ['public/sw.js', 'src/sw.js', 'src/sw.ts'].some((f) => existsSync(join(dir, f))) || !!deps['vite-plugin-pwa'] || has(/serviceWorker\.register/)
  add('Browser', 'works offline (service worker)', !!worker, worker ? '' : 'missing')
  const ai = code.find(([, t]) => /\b(LanguageModel|Summarizer|Translator|Proofreader|Writer)\b/.test(t) && /\bavailability\b/.test(t))?.[0]
  add('Browser', 'on-device AI where it helps', ai ? true : null, ai || 'none (fine unless apps.md plans it)')
  if (ai) seen('Browser', 'one switch hides AI', /hideAi|Hide AI|onDeviceAi:|\bai: (true|r\.ai)/i)

  // ---- Quality
  const ci = existsSync(join(dir, '.github/workflows')) ? readdirSync(join(dir, '.github/workflows')).map((f) => read(join(dir, '.github/workflows', f))).join('\n') : ''
  const check = pkg.scripts?.check ?? ''
  add('Quality', 'unit tests', tests.some((p) => /\.(test|spec)\./.test(p)) && /vitest|node --test/.test(pkg.scripts?.test ?? ''), `${tests.length} test files`)
  add('Quality', 'real-Chrome checks with axe', tests.some((p) => /axe/.test(read(p)) && /playwright/.test(read(p))) || files.some((p) => /axe/.test(read(p)) && /playwright/.test(read(p))))
  add('Quality', 'CI runs lint', /lint/.test(ci) || (/run check/.test(ci) && /lint/.test(check)))
  add('Quality', 'CI runs tests', /npm (run )?test\b/.test(ci) || (/run check/.test(ci) && /test/.test(check)))
  add('Quality', 'CI uses Node 24', /node-version:\s*["']?24/.test(ci) || (/node-version-file:\s*\.nvmrc/.test(ci) && /^v?24/.test(read(join(dir, '.nvmrc')))), ci.match(/node-version:\s*(\S+)/)?.[1] ?? 'no workflow')
  const release = has(/const RELEASES\b/) || ['public/whats-new.json'].find((f) => existsSync(join(dir, f)))
  add('Quality', 'release notes in the app', !!release, release || 'no RELEASES list')
  const shown = release && read(join(dir, release)).match(/APP_VERSION\s*=\s*["']([\w.-]+)["']|["']?version["']?:\s*["']([\w.-]+)["']/)?.slice(1).find(Boolean)
  if (shown) add('Quality', 'package.json has the same version', (pkg.version ?? '').startsWith(shown), `package ${pkg.version}, app ${shown}`)
  add('Quality', 'README and CLAUDE.md', existsSync(join(dir, 'README.md')) && existsSync(join(dir, 'CLAUDE.md')), ['README.md', 'CLAUDE.md'].filter((f) => !existsSync(join(dir, f))).map((f) => `no ${f}`).join(', '))

  // ---- State of the repo: for information, except stale content
  const dirty = git(dir, 'status', '--porcelain').split('\n').filter(Boolean).length
  add('Repo', 'nothing uncommitted', dirty ? null : true, dirty ? `${dirty} files: someone may be working here` : '')
  if (content && app.staleAfterHours) { // Research may publish nothing for weeks
    const last = Number(git(dir, 'log', '-1', '--format=%ct', '--', app.content)) * 1000, hours = Math.round((Date.now() - last) / 36e5)
    add('Repo', `new content within ${app.staleAfterHours} hours`, last ? hours <= app.staleAfterHours : null, last ? `last local commit ${hours}h ago (git fetch first)` : 'no history')
  }
  return { key, app, rows }
}

const results = chosen.map(audit)
if (json) console.log(JSON.stringify(results.map(({ key, rows }) => ({ app: key, checks: rows.map(([area, name, ok, note]) => ({ area, name, ok, note })) })), null, 2))
else if (results.length > 1) {
  const icon = (v) => (v === true ? '✔' : v === false ? '✘' : '·')
  const names = [...new Set(results.flatMap((r) => r.rows.map((x) => `${x[0]}: ${x[1].replace(/“.*”, /, '').replace(/data-facet=.*/, 'data-facet').replace(/CNAME is .*/, 'CNAME').replace(/within \d+ hours/, 'on time')}`)))]
  const key = (x) => `${x[0]}: ${x[1].replace(/“.*”, /, '').replace(/data-facet=.*/, 'data-facet').replace(/CNAME is .*/, 'CNAME').replace(/within \d+ hours/, 'on time')}`
  const w = Math.max(...names.map((n) => n.length))
  console.log(' '.repeat(w), ...results.map((r) => r.key.slice(0, 8).padEnd(8)))
  for (const n of names) console.log(n.padEnd(w), ...results.map((r) => icon(r.rows.find((x) => key(x) === n)?.[2]).padEnd(8)))
  console.log('\n✔ found   ✘ missing   · not needed, or check by hand')
  console.log(results.map((r) => `${r.key} ${r.rows.filter((x) => x[2]).length}/${r.rows.filter((x) => x[2] !== null).length}`).join('   '))
} else {
  const { app, rows } = results[0]
  console.log(`${app.name} (${app.folder}/)`)
  let area = ''
  for (const [a, name, ok, note] of rows) {
    if (a !== area) console.log(`\n${area = a}`)
    console.log(`  ${ok === true ? '✔' : ok === false ? '✘' : '·'} ${name}${note && ok !== true ? `: ${note}` : ''}`)
  }
  console.log(`\n${rows.filter((r) => r[2]).length} of ${rows.filter((r) => r[2] !== null).length}`)
}
