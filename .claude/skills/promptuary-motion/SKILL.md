---
name: promptuary-motion
description: Add animation and micro-interactions to Promptuary apps and sites with anime.js v4 and the shared motion presets (enter, staggerIn, pop, revealOnScroll, countUp), plus guidance for React Bits animated components. Use for entrances, list staggers, scroll reveals, number counters, logo or SVG draw-ins, text effects, success feedback, theme transitions, or any "make it feel alive" request.
---

# Promptuary motion

Presets: `brand/tokens/motion.js` (copy to `src/lib/motion.js`). Install with `npm i animejs` (v4, ESM named imports).

## Character

Things **settle into place**: a fade plus a 12px rise, `outExpo`, 40ms stagger. Feedback is quick (120–200ms), entrances are 320ms or less, and marketing hero moments are 900ms or less. Nothing loops for decoration on a work surface. Motion explains change: where something came from, what just saved, what's new.

## Which tool

| Need | Use |
|---|---|
| Hover, focus, press, colour change | CSS `transition` with `--dur-fast` and `--ease-out` |
| Dialog or menu in and out | CSS keyframes (`popIn`, `dropIn`) ≤ 200ms |
| Theme switch | `document.startViewTransition` + `flushSync` (skip it under reduced motion) |
| List, grid or bento entrance | `staggerIn()` |
| Section reveal on scroll (marketing) | `revealOnScroll()` |
| KPI number | `countUp()` |
| Saved / copied / done | `pop()` + toast |
| Logo or SVG line draw | anime.js `svg.createDrawable` + `animate(drawable, { draw: ['0 0', '0 1'] })` |
| Headline text effects | React Bits Split Text / Blur Text / Shiny Text, or anime.js `splitText` |
| Hero backgrounds, 3D galleries, tilt and pixel effects | React Bits (marketing only; see `promptuary-landing`) |

## React pattern

```jsx
import { useEffect, useRef } from 'react'
import { createScope } from 'animejs'
import { staggerIn } from '@/lib/motion'

export function Grid({ items }) {
  const root = useRef(null)
  useEffect(() => {
    const scope = createScope({ root }).add(() => { staggerIn('.tile') })
    return () => scope.revert() // cleans up every animation created in the scope
  }, [])
  return <div ref={root}>{items.map(i => <article className="tile" key={i.id}>…</article>)}</div>
}
```

## Rules

1. **Animate only `transform` and `opacity`** (and SVG `draw`). Never animate layout properties.
2. **Reduced motion:** every preset already applies the final state instantly. Any custom animation must check `reducedMotion()` first. WebGL effects show a static frame.
3. **Never block input.** Animations are interruptible, and buttons work mid-animation.
4. **Don't animate on every render.** Run entrances once per mount, not on data refresh.
5. Elements start in their final visible state in HTML/SSR and animate *from* the hidden state, so nothing stays invisible if JS fails.
6. Clean up: `scope.revert()` in React, and pause off-screen loops with `IntersectionObserver`.
7. Each app gets at most **one signature moment** (e.g. Markdown's slide transitions, Tasks' timer ring). Keep everything else quiet.

## Pair with

`animate` (whether and how to animate one thing), `choreograph` (groups, staggers, sequences), `vercel-react-view-transitions` (theme and route transitions) and `emil-design-eng` (micro-interaction polish). Their durations and curves stay within the brand limits above. Promptuary rules win on any conflict (see `docs/SKILLS.md`).
