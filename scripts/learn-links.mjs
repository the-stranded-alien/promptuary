#!/usr/bin/env node
// Reads learn-kit/links.json, checks every lesson and every path in the three courses, and writes learn-kit/tools/deeper.json.
// Each course is built alone, so the names of the other courses' lessons travel in that file.
//   node scripts/learn-links.mjs [--check]
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
const top = join(import.meta.dirname, '..'), OUT = join(top, 'learn-kit/tools/deeper.json'), problems = []
const COURSES = { learn: ['learn/site', 'learn/content/paths.txt'], ai: ['ai/site', 'ai/content/paths.txt'], 'ai-frameworks': ['ai-frame/web/static', 'ai-frame/tools/paths.txt'] }
const { none, pairs } = JSON.parse(readFileSync(join(top, 'learn-kit/links.json'), 'utf8')), names = {}, out = {}
for (const [c, [site]] of Object.entries(COURSES)) { const { PAGES } = await import(pathToFileURL(join(top, site, 'course.js'))); names[c] = new Map(PAGES.map((p) => [p.id, p.name])); out[c] = {} }
const seen = new Set()
for (const pair of pairs) {
  const [a, b] = pair.map((x) => x.split('/'))
  if (a[0] === b[0]) problems.push(`${pair}: both are in the same course`)
  if (seen.has(`${pair}`)) problems.push(`${pair}: is there twice`); seen.add(`${pair}`)
  for (const [c, id] of [a, b]) if (!names[c]?.has(id)) problems.push(`${c}/${id} does not exist`)
  for (const [[c, id], [d, other]] of [[a, b], [b, a]]) (out[c][id] ??= []).push([d, other, names[d]?.get(other)])
}
for (const [c, [, file]] of Object.entries(COURSES)) for (const block of readFileSync(join(top, file), 'utf8').trim().split(/\n\n+/)) {
  const [name, , ...ids] = block.split('\n'), linked = ids.join(' ').split(/\s+/).some((id) => out[c][id])
  if (!linked && !none.includes(`${c}: ${name}`)) problems.push(`${c}: the path “${name}” leads to no other course. Add a pair, or name it in "none"`)
  if (linked && none.includes(`${c}: ${name}`)) problems.push(`${c}: “${name}” has a link now. Take it out of "none"`)
}
const text = `${JSON.stringify(out, null, 1)}\n`
if (process.argv.includes('--check')) { if (!existsSync(OUT) || readFileSync(OUT, 'utf8') !== text) problems.push('learn-kit/tools/deeper.json is old. Run: scripts/sync-learn-kit.sh --write') } else if (!problems.length) writeFileSync(OUT, text)
if (problems.length) { console.error(problems.map((p) => `✘ ${p}`).join('\n')); process.exit(1) }
console.log(`${pairs.length} pairs of lessons are connected`)
