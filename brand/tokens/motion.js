/**
 * Promptuary motion presets for anime.js v4.
 *
 *   npm i animejs
 *   import { animate, stagger, createScope, onScroll } from 'animejs'
 *   import { MOTION, reducedMotion, enter, staggerIn, revealOnScroll } from './motion.js'
 *
 * Rules:
 *   - UI feedback ≤ 200ms, entrances ≤ 320ms, hero/marketing moments ≤ 900ms.
 *   - Animate transform and opacity only (no width, height, top or left).
 *   - Every preset is a no-op (final state applied instantly) under
 *     prefers-reduced-motion.
 *   - In React, create animations inside createScope({ root }) in a
 *     useEffect and call scope.revert() in the cleanup.
 */
import { animate, stagger, onScroll } from 'animejs'

export const MOTION = {
  fast: 120,
  base: 200,
  slow: 320,
  hero: 900,
  ease: 'outExpo',
  easeSoft: 'outQuart',
  spring: 'outBack(1.4)',
  distance: 12, // px an element travels on entrance
}

export const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Fade and rise one or more targets into place. */
export function enter(targets, { delay = 0, duration = MOTION.slow, y = MOTION.distance } = {}) {
  if (reducedMotion()) return animate(targets, { opacity: 1, translateY: 0, duration: 0 })
  return animate(targets, {
    opacity: { from: 0, to: 1 },
    translateY: { from: y, to: 0 },
    duration,
    delay,
    ease: MOTION.ease,
  })
}

/** Lists, grids and bento tiles: stagger children in. */
export function staggerIn(targets, { each = 40, from = 'first', duration = MOTION.slow } = {}) {
  if (reducedMotion()) return animate(targets, { opacity: 1, translateY: 0, scale: 1, duration: 0 })
  return animate(targets, {
    opacity: { from: 0, to: 1 },
    translateY: { from: MOTION.distance, to: 0 },
    scale: { from: 0.98, to: 1 },
    duration,
    delay: stagger(each, { from }),
    ease: MOTION.ease,
  })
}

/** Small success "pop" for a button or badge. */
export function pop(target) {
  if (reducedMotion()) return null
  return animate(target, { scale: [1, 1.08, 1], duration: 360, ease: MOTION.spring })
}

/** Reveal targets as they scroll into view (marketing pages). */
export function revealOnScroll(targets, { container } = {}) {
  if (reducedMotion()) return animate(targets, { opacity: 1, translateY: 0, duration: 0 })
  return animate(targets, {
    opacity: { from: 0, to: 1 },
    translateY: { from: 24, to: 0 },
    duration: 700,
    delay: stagger(60),
    ease: MOTION.easeSoft,
    autoplay: onScroll({ container, enter: 'bottom-=10% top' }),
  })
}

/** Count a number up (KPI tiles). Writes formatted text into the element. */
export function countUp(el, to, { duration = 900, format = n => Math.round(n).toLocaleString() } = {}) {
  const state = { n: 0 }
  if (reducedMotion()) { el.textContent = format(to); return null }
  return animate(state, { n: to, duration, ease: MOTION.easeSoft, onUpdate: () => { el.textContent = format(state.n) } })
}

/*
 * React pattern (copy this):
 *
 *   import { useEffect, useRef } from 'react'
 *   import { createScope } from 'animejs'
 *   import { staggerIn } from '@/lib/motion'
 *
 *   export function FeatureGrid({ items }) {
 *     const root = useRef(null)
 *     useEffect(() => {
 *       const scope = createScope({ root }).add(() => { staggerIn('.feature-tile') })
 *       return () => scope.revert()
 *     }, [])
 *     return <div ref={root}>{items.map(i => <div className="feature-tile" key={i.id}>…</div>)}</div>
 *   }
 */
