#!/usr/bin/env node
// Read-only brand audit for a Promptuary app source folder.
// Usage: node brand-audit.mjs <src-dir> [--json]
// Reports: hard-coded colours in components, Tailwind palette classes,
// direct icon-library imports, native dialogs, browser dropdowns and date pickers, and native title tooltips.
// Token files (promptuary.css, tailwind-theme.css, *theme*.js, icons.*) are skipped.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, basename } from 'node:path'

const root = process.argv[2]
if (!root) { console.error('Usage: brand-audit.mjs <src-dir> [--json]'); process.exit(1) }
const asJson = process.argv.includes('--json')

const SKIP_DIRS = new Set(['node_modules', '.next', 'dist', 'out', '.git', 'coverage', 'public'])
const SKIP_FILES = /(^promptuary\.css$|^tailwind-theme\.css$|theme.*\.(js|ts)$|^icons\.(jsx|tsx|js|ts)$|\.test\.|\.spec\.)/
const EXT = /\.(jsx?|tsx?|css|scss|html)$/

const RULES = [
  { id: 'hex-colour', re: /#[0-9a-fA-F]{3,8}\b(?![\w-]*\s*[:=]\s*['"]?(slot|SLOTS))/g, only: /\.(jsx?|tsx?)$/, why: 'Hard-coded colour in a component; use a token' },
  { id: 'rgb-colour', re: /\brgba?\(\s*\d/g, only: /\.(jsx?|tsx?)$/, why: 'Hard-coded rgb() in a component; use a token or color-mix()' },
  { id: 'tw-palette', re: /\b(?:bg|text|border|from|via|to|ring|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|yellow|lime|green|emerald|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|teal|amber)-\d{2,3}\b/g, why: 'Tailwind palette class; use bg-surface / text-ink-* / bg-accent etc.' },
  { id: 'icon-import', re: /from\s+['"](lucide-react|@icon-park\/react|react-icons[^'"]*|@heroicons[^'"]*)['"]/g, only: /\.(jsx?|tsx?)$/, why: 'Import icons from the app icons wrapper (IconPark), not the library' },
  { id: 'native-dialog', re: /\b(?:window\.)?(?:alert|confirm|prompt)\s*\(/g, only: /\.(jsx?|tsx?)$/, why: 'Native dialog; use toast / askConfirm / askText' },
  { id: 'browser-control', re: /<select\b|<datalist\b|\btype=\{?["'](?:date|time|month|week|datetime-local|color)["']/g, only: /\.(jsx|tsx|html)$/, why: "The browser's own dropdown, date or colour picker; use brand/templates/pickers or a component of ours" },
  { id: 'title-tooltip', re: /<[a-z][\w-]*\b[^>]*\stitle=\{?["'`]/g, only: /\.(jsx|tsx|html)$/, why: 'Native title tooltip; use data-tooltip / data-tip' },
]

const findings = []
const walk = dir => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) { if (!SKIP_DIRS.has(name)) walk(p); continue }
    if (!EXT.test(name) || SKIP_FILES.test(basename(name))) continue
    const lines = readFileSync(p, 'utf8').split('\n')
    lines.forEach((line, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
      for (const r of RULES) {
        if (r.only && !r.only.test(name)) continue
        r.re.lastIndex = 0
        const m = line.match(r.re)
        if (m) findings.push({ file: relative(process.cwd(), p), line: i + 1, rule: r.id, match: m[0], why: r.why })
      }
    })
  }
}
walk(root)

if (asJson) { console.log(JSON.stringify(findings, null, 2)) } else {
  const byRule = findings.reduce((a, f) => ((a[f.rule] ??= []).push(f), a), {})
  for (const [rule, list] of Object.entries(byRule)) {
    console.log(`\n${rule} (${list.length}): ${list[0].why}`)
    for (const f of list.slice(0, 40)) console.log(`  ${f.file}:${f.line}  ${f.match}`)
    if (list.length > 40) console.log(`  … ${list.length - 40} more`)
  }
  console.log(`\n${findings.length} finding(s) in ${root}`)
}
