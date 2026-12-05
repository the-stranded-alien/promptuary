#!/usr/bin/env node
/**
 * Inlines IconPark icons into static HTML (the hub website has no build step).
 *
 *   node scripts/inline-icons.mjs website/index.html
 *
 * In the HTML, write an empty placeholder:
 *   <i data-icon="Lock" data-size="24"></i>                 multi-colour (size >= 16)
 *   <i data-icon="Lock" data-size="14"></i>                 two-tone (size < 16)
 *   <i data-icon="Lock" data-size="20" data-theme="outline"></i>
 * The script fills it with the SVG, using the brand slot colours (#0a0b01–04)
 * that brand/tokens/promptuary.css maps to --ip-* tokens. It is idempotent:
 * re-running replaces what is already inside each placeholder.
 *
 * Needs @icon-park/react, react and react-dom from any node_modules folder:
 * ICONPARK_NODE_MODULES=/path/to/node_modules (default: markdown/node_modules).
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const modules = process.env.ICONPARK_NODE_MODULES || join(root, 'markdown', 'node_modules')
const require = createRequire(join(modules, 'noop.js'))
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const Park = require('@icon-park/react')

const SLOTS = ['#0a0b01', '#0a0b02', '#0a0b03', '#0a0b04']
const files = process.argv.slice(2)
if (!files.length) {
  console.error('usage: node scripts/inline-icons.mjs <file.html> [...]')
  process.exit(1)
}

const placeholder = /<i((?:\s+[\w-]+="[^"]*")*?\s+data-icon="([A-Za-z0-9]+)"(?:\s+[\w-]+="[^"]*")*)\s*>[\s\S]*?<\/i>/g
let missing = 0

for (const file of files) {
  const html = readFileSync(file, 'utf8')
  let count = 0
  const out = html.replace(placeholder, (match, attrs, name) => {
    const Icon = Park[name]
    if (!Icon) {
      console.error(`${file}: no IconPark icon named "${name}"`)
      missing++
      return match
    }
    const size = Number(/data-size="(\d+)"/.exec(attrs)?.[1] ?? 20)
    const theme = /data-theme="([\w-]+)"/.exec(attrs)?.[1] ?? (size >= 16 ? 'multi-color' : 'two-tone')
    const markup = renderToStaticMarkup(React.createElement(Icon, { theme, size, fill: SLOTS, strokeWidth: 4 }))
    const svg = markup.replace(/^<span[^>]*>/, '').replace(/<\/span>$/, '').replace('<svg ', '<svg aria-hidden="true" focusable="false" ')
    const cleanAttrs = attrs.replace(/\s+class="[^"]*"/, '').replace(/\s+aria-hidden="[^"]*"/, '')
    const extra = /class="([^"]*)"/.exec(attrs)?.[1]
    count++
    return `<i class="i-icon ip ip-${theme}${extra ? ' ' + extra.replace(/\bi-icon\b|\bip(-[\w-]+)?\b/g, '').trim() : ''}"${cleanAttrs} aria-hidden="true">${svg}</i>`
  })
  writeFileSync(file, out.replace(/class="([^"]*?)\s+"/g, 'class="$1"'))
  console.log(`${file}: ${count} icons inlined`)
}
process.exit(missing ? 1 : 0)
