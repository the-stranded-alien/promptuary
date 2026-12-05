#!/usr/bin/env node
// WCAG contrast ratio between two hex colours.
// Usage: node contrast.mjs '#57537A' '#EFEDF8' ['#fg2' '#bg2' ...]
const lum = hex => {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h
  const [r, g, b] = [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }

const args = process.argv.slice(2)
if (args.length < 2 || args.length % 2) { console.error('Usage: contrast.mjs <fg> <bg> [<fg> <bg> …]'); process.exit(1) }
let fail = false
for (let i = 0; i < args.length; i += 2) {
  const r = ratio(args[i], args[i + 1])
  const verdict = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large / UI only' : 'FAIL'
  if (r < 4.5) fail = true
  console.log(`${args[i]} on ${args[i + 1]}: ${r.toFixed(2)}:1  ${verdict}`)
}
process.exitCode = fail ? 2 : 0
