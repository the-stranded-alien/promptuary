// promptuary.in: looks, themes, reveals, demos and the latest edition. No dependencies.
(function () {
  var root = document.documentElement
  var LOOKS = ['glass', 'retro', 'brutal']
  var moreQuery = matchMedia('(prefers-contrast: more)')
  var themeMeta = document.querySelector('meta[name="theme-color"]')

  function save(key, value) {
    try { localStorage.setItem(key, value) } catch (e) { /* private mode: keep the choice for this visit only */ }
  }
  function read(key) {
    try { return localStorage.getItem(key) } catch (e) { return null }
  }

  // ---- Look ----
  function setLook(look, persist) {
    if (LOOKS.indexOf(look) < 0) return
    root.dataset.style = look
    document.querySelectorAll('[data-look]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.look === look))
    })
    if (persist) save('promptuary:look', look)
    placeThumbs()
    syncThemeColor()
  }

  // The coloured part of the look switch slides to the chosen button
  function placeThumbs() {
    document.querySelectorAll('.look-switch').forEach(function (box) {
      var on = box.querySelector('[aria-pressed="true"]')
      if (!on || !on.offsetWidth) return
      box.style.setProperty('--x', on.offsetLeft + 'px')
      box.style.setProperty('--w', on.offsetWidth + 'px')
      box.classList.add('has-thumb')
    })
  }

  // Changes how the whole page looks. The new version opens in a circle from
  // the button that was pressed; without support, or with less motion, it just changes.
  var swaps = 0
  function swap(button, change) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
    var box = button.getBoundingClientRect()
    var x = box.left + box.width / 2, y = box.top + box.height / 2
    var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    var mine = ++swaps
    root.classList.add('is-swapping')
    var move = document.startViewTransition(change)
    move.ready.then(function () {
      root.animate(
        { clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + far + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 620, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    }).catch(function () { /* skipped by a newer one */ })
    move.finished.finally(function () { if (mine === swaps) root.classList.remove('is-swapping') })
  }

  // ---- Theme: light by default; dark only when the visitor picks it ----
  var themeBtn = document.querySelector('.theme-btn')
  function isDark() { return root.classList.contains('dark') }
  function applyTheme(dark) {
    root.classList.toggle('dark', dark)
    var label = dark ? 'Switch to light theme' : 'Switch to dark theme'
    themeBtn.setAttribute('aria-label', label)
    themeBtn.setAttribute('data-tip', label)
    syncThemeColor()
  }
  function syncThemeColor() {
    if (!themeMeta) return
    themeMeta.setAttribute('content', getComputedStyle(document.body).backgroundColor)
  }

  var menu = document.getElementById('menu')
  if (menu) menu.addEventListener('toggle', placeThumbs)
  document.addEventListener('click', function (event) {
    var lookBtn = event.target.closest('[data-look]')
    if (lookBtn && lookBtn.dataset.look !== root.dataset.style) swap(lookBtn, function () { setLook(lookBtn.dataset.look, true) })
    var menuLink = event.target.closest('.menu a')
    if (menuLink && menu.hidePopover) menu.hidePopover()
  })
  // ---- Apps dropdown: opens on hover, click, or Enter/Space; Escape and clicks outside close it ----
  var appsMenu = document.querySelector('.apps-menu')
  if (appsMenu) {
    var appsBtn = appsMenu.querySelector('.apps-btn')
    var hoverable = matchMedia('(hover: hover) and (pointer: fine)')
    var closeTimer = 0, hoveredAt = 0
    var setApps = function (open) {
      clearTimeout(closeTimer)
      appsMenu.classList.toggle('open', open)
      appsBtn.setAttribute('aria-expanded', String(open))
    }
    // A mouse opens it on the way to the click, so that click mustn't close it again
    appsBtn.addEventListener('click', function () { setApps(!appsMenu.classList.contains('open') || performance.now() - hoveredAt < 600) })
    appsMenu.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse' || !hoverable.matches) return; if (!appsMenu.classList.contains('open')) hoveredAt = performance.now(); setApps(true) })
    appsMenu.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse' || !hoverable.matches) return
      closeTimer = setTimeout(function () { if (!appsMenu.contains(document.activeElement) || document.activeElement === appsBtn) setApps(false) }, 220)
    })
    appsMenu.addEventListener('focusout', function (e) { if (!appsMenu.contains(e.relatedTarget)) setApps(false) })
    appsMenu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && appsMenu.classList.contains('open')) { setApps(false); appsBtn.focus() }
      if (e.key === 'ArrowDown' && e.target === appsBtn) { e.preventDefault(); setApps(true); appsMenu.querySelector('.am-open').focus() }
    })
    document.addEventListener('pointerdown', function (e) { if (!appsMenu.contains(e.target)) setApps(false) })
  }

  themeBtn.addEventListener('click', function () {
    var next = !isDark()
    swap(themeBtn, function () { applyTheme(next) })
    save('promptuary:theme', next ? 'dark' : 'light')
  })
  moreQuery.addEventListener('change', function (e) { root.classList.toggle('high-contrast', e.matches) })

  setLook(root.dataset.style, false)
  addEventListener('resize', placeThumbs, { passive: true })
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeThumbs)
  applyTheme(isDark())

  // ---- The header marks the section you're in ----
  var spied = Array.prototype.slice.call(document.querySelectorAll('.nav-links > a[href^="#"]')).filter(function (a) { return document.getElementById(a.hash.slice(1)) })
  if (spied.length && 'IntersectionObserver' in window) {
    var spyIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        spied.forEach(function (a) {
          if (a.hash !== '#' + entry.target.id) return
          if (entry.isIntersecting) a.setAttribute('aria-current', 'true')
          else a.removeAttribute('aria-current')
        })
      })
    }, { rootMargin: '-40% 0px -59% 0px' })
    spied.forEach(function (a) { spyIo.observe(document.getElementById(a.hash.slice(1))) })
  }

  // ---- Footer year ----
  var year = document.querySelector('[data-year]')
  if (year) year.textContent = String(new Date().getFullYear())

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---- Count-up for stat numbers: the HTML already holds the final value ----
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'))
  if (counters.length && !reduce && 'IntersectionObserver' in window) {
    var fmt = function (n) { return n.toLocaleString('en-US') }
    var countIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return
        countIo.unobserve(entry.target)
        var el = entry.target
        var target = Number(el.dataset.count)
        var suffix = el.dataset.suffix || ''
        var start = performance.now()
        var tick = function (now) {
          var t = Math.min(1, (now - start) / 900)
          var eased = 1 - Math.pow(1 - t, 3)
          el.textContent = fmt(Math.round(target * eased)) + suffix
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
    }, { threshold: 0.6 })
    counters.forEach(function (el) { countIo.observe(el) })
  }

  // ---- Scroll progress bar, nav shadow and the backdrop parallax value ----
  var progress = document.createElement('div')
  progress.className = 'progress'
  progress.setAttribute('aria-hidden', 'true')
  document.body.appendChild(progress)
  var nav = document.querySelector('.nav')
  var scrollQueued = false

  // Tool panels stack: --cover says how far the next panel has slid over this one
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'))
  var stacks = matchMedia('(min-width: 961px) and (min-height: 700px)')
  function coverPanels() {
    if (!panels.length || reduce) return
    // Read first, then write, so the browser lays the page out once
    var tops = panels.map(function (p) { return p.getBoundingClientRect().top })
    var height = panels[0].offsetHeight
    panels.forEach(function (p, i) {
      var cover = stacks.matches && i < panels.length - 1 ? 1 - (tops[i + 1] - tops[i]) / (height + 32) : 0
      cover = Math.max(0, Math.min(1, cover))
      p.style.setProperty('--cover', cover.toFixed(3))
      p.classList.toggle('covered', cover > 0.01)
    })
  }
  // Going back with the keyboard can land on a panel that's under another one: bring it out
  panels.forEach(function (p) {
    p.addEventListener('focusin', function (e) {
      if (!stacks.matches || !p.classList.contains('covered') || !e.target.matches(':focus-visible')) return
      var deck = p.parentElement, y = deck.getBoundingClientRect().top + scrollY
      for (var i = 0; i < panels.indexOf(p); i++) y += panels[i].offsetHeight + 32
      scrollTo({ top: y - 118, behavior: reduce ? 'auto' : 'smooth' })
    })
  })
  function onScroll() {
    scrollQueued = false
    var max = document.documentElement.scrollHeight - innerHeight
    var y = scrollY
    root.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : '0')
    if (!reduce) root.style.setProperty('--scroll', String(Math.round(y)))
    if (nav) nav.classList.toggle('is-scrolled', y > 8)
    coverPanels()
  }
  addEventListener('scroll', function () {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScroll) }
  }, { passive: true })
  addEventListener('resize', onScroll, { passive: true })
  onScroll()

  // ---- Pointer effects: a backdrop glow that follows the cursor, and card tilt ----
  var finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
  if (!reduce && finePointer) {
    var glowQueued = false, px = 0, py = 0
    addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY
      if (glowQueued) return
      glowQueued = true
      requestAnimationFrame(function () {
        glowQueued = false
        root.style.setProperty('--mx', px + 'px')
        root.style.setProperty('--my', py + 'px')
        root.classList.add('has-pointer')
      })
    }, { passive: true })
    document.addEventListener('pointerleave', function () { root.classList.remove('has-pointer') })

    var MAX_TILT = 5 // degrees
    document.querySelectorAll('.tile, .plan, .group, .stat, .step, .spot-art, .panel-demo .mock').forEach(function (card) {
      card.classList.add('tilt')
      if (card.parentElement) card.parentElement.style.perspective = '1400px'
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect()
        var x = (e.clientX - r.left) / r.width - 0.5  // -0.5 … 0.5
        var y = (e.clientY - r.top) / r.height - 0.5
        var angle = Math.min(1, Math.hypot(x, y) * 2) * MAX_TILT
        card.classList.add('is-tilting')
        // Rotate around the axis perpendicular to the pointer direction.
        card.style.rotate = (-y).toFixed(3) + ' ' + x.toFixed(3) + ' 0 ' + angle.toFixed(2) + 'deg'
      })
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting')
        card.style.rotate = ''
      })
    })
  }

  // ---- Coloured bands: the cubes around the pointer light up ----
  if (!reduce && finePointer) {
    document.querySelectorAll('.band').forEach(function (band) {
      if (!band.querySelector('.cubes.colour')) return
      var queued = false, x = 0, y = 0
      band.addEventListener('pointermove', function (e) {
        x = e.clientX; y = e.clientY
        if (queued) return
        queued = true
        requestAnimationFrame(function () {
          queued = false
          var r = band.getBoundingClientRect()
          band.style.setProperty('--bx', (x - r.left).toFixed(0) + 'px')
          band.style.setProperty('--by', (y - r.top).toFixed(0) + 'px')
          band.classList.add('is-lit')
        })
      }, { passive: true })
      band.addEventListener('pointerleave', function () { band.classList.remove('is-lit') })
    })
  }

  // ---- The logo: leans toward the pointer, and its facets answer to their names ----
  var art = document.querySelector('.hero-art')
  function lift(box, face, on) {
    if (!box) return
    box.querySelectorAll('[data-face="' + face + '"]').forEach(function (el) { el.classList.toggle('up', on) })
  }
  if (art && !reduce) {
    if (finePointer) {
      var goal = { x: 0, y: 0 }, now = { x: 0, y: 0 }, moving = false
      var settle = function () {
        now.x += (goal.x - now.x) * 0.09
        now.y += (goal.y - now.y) * 0.09
        art.style.setProperty('--ry', (now.x * 22).toFixed(2) + 'deg')
        art.style.setProperty('--rx', (now.y * -18).toFixed(2) + 'deg')
        art.style.setProperty('--px', now.x.toFixed(3))
        art.style.setProperty('--py', now.y.toFixed(3))
        moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.002
        if (moving) requestAnimationFrame(settle)
      }
      var hero = art.closest('.band')
      var aim = function (x, y) { goal.x = x; goal.y = y; if (!moving) { moving = true; requestAnimationFrame(settle) } }
      hero.addEventListener('pointermove', function (e) {
        var r = art.getBoundingClientRect()
        aim(Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / innerWidth * 1.6)), Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / innerHeight * 1.6)))
      }, { passive: true })
      hero.addEventListener('pointerleave', function () { aim(0, 0) })
      art.querySelectorAll('[data-face]').forEach(function (el) {
        el.addEventListener('pointerenter', function () { lift(art, el.dataset.face, true) })
        el.addEventListener('pointerleave', function () { lift(art, el.dataset.face, false) })
      })
    }
    // Once, after it has come together: each facet shows itself in turn
    ;['coral', 'amber', 'teal', 'violet', 'magenta'].forEach(function (face, i) {
      setTimeout(function () { lift(art, face, true) }, 1700 + i * 260)
      setTimeout(function () { lift(art, face, false) }, 2200 + i * 260)
    })
  }

  // ---- "One cube, many faces": a row lifts its facet ----
  var idea = document.querySelector('.idea')
  if (idea) {
    idea.querySelectorAll('[data-face]').forEach(function (el) {
      var on = function () { lift(idea, el.dataset.face, true) }, off = function () { lift(idea, el.dataset.face, false) }
      el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off)
      el.addEventListener('focusin', on); el.addEventListener('focusout', off)
    })
    if (!reduce && 'IntersectionObserver' in window) {
      var ideaIo = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return
        ideaIo.disconnect()
        ;['violet', 'amber', 'teal', 'coral', 'magenta'].forEach(function (face, i) {
          setTimeout(function () { lift(idea, face, true) }, 250 + i * 240)
          setTimeout(function () { lift(idea, face, false) }, 760 + i * 240)
        })
      }, { threshold: 0.45 })
      ideaIo.observe(idea)
    }
  }

  // ---- Demos: the pictures of the tools play once when they come into view ----
  // The finished picture is in the HTML, so without this it's simply there.
  function typeDemo(box) {
    var src = box.querySelector('.md-src'), chars = [], line = 0
    var walk = document.createTreeWalker(src, NodeFilter.SHOW_TEXT), nodes = []
    while (walk.nextNode()) nodes.push(walk.currentNode)
    nodes.forEach(function (node) {
      var bits = document.createDocumentFragment()
      node.data.split('').forEach(function (c) {
        if (c === '\n') { line++; bits.appendChild(document.createTextNode(c)); return }
        var el = document.createElement('span')
        el.className = 'ch'; el.textContent = c
        chars.push({ el: el, line: line }); bits.appendChild(el)
      })
      node.replaceWith(bits)
    })
    var marks = Array.prototype.slice.call(box.querySelectorAll('[data-at]'))
    return function () {
      var start = performance.now(), shown = 0, caret = null
      requestAnimationFrame(function tick(t) {
        var want = Math.min(chars.length, Math.floor((t - start) / 17))
        for (; shown < want; shown++) chars[shown].el.classList.add('in')
        if (caret) caret.classList.remove('caret')
        var done = shown >= chars.length
        caret = shown && !done ? chars[shown - 1].el : null
        if (caret) caret.classList.add('caret')
        var at = done ? Infinity : shown ? chars[shown - 1].line : 0
        marks.forEach(function (m) { if (+m.dataset.at <= at) m.classList.add('in') })
        if (!done) requestAnimationFrame(tick)
      })
    }
  }
  function viewsDemo(box) {
    var show = function (v) { box.querySelectorAll('[data-v]').forEach(function (el) { el.classList.toggle('on', el.dataset.v === v) }) }
    show('all')
    return function () { setTimeout(function () { show('plain') }, 1500) }
  }
  if (!reduce && 'IntersectionObserver' in window) {
    document.querySelectorAll('[data-demo]').forEach(function (box) {
      var kind = box.dataset.demo
      var play = kind === 'type' ? typeDemo(box) : kind === 'views' ? viewsDemo(box) : function () {}
      if (kind !== 'views') box.classList.add('is-ready')
      var demoIo = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return
        demoIo.disconnect()
        box.classList.add('is-playing')
        play()
      }, { threshold: 0.35 })
      demoIo.observe(box)
    })
  }

  // ---- The latest edition of the Newsletter ----
  // The HTML holds a real one. This brings in the newest, once someone is about to see it.
  var slots = document.querySelectorAll('[data-latest]')
  function fillLatest(edition) {
    var day = String(edition.date), stories = edition.stories
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Array.isArray(stories) || stories.length < 5) return
    var facets = { ai: 'violet', databases: 'magenta', systems: 'coral', engineering: 'amber', tools: 'teal' }
    var colour = function (s) { return 'var(--pr-' + (facets[s.topic] || 'amber') + ')' }
    var date = new Date(day + 'T00:00:00Z')
    var says = {
      day: date.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }) + ', ' + date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }),
      title: edition.title, lead: stories[0].title, why: stories[0].gist || stories[0].whyRead,
      1: stories[1].title, 2: stories[2].title, 3: stories[3].title,
      count: 'Read all ' + stories.length + ' stories'
    }
    slots.forEach(function (el) {
      var key = el.dataset.latest
      if (key !== 'list') { if (typeof says[key] === 'string') el.textContent = says[key]; if (el.previousElementSibling && +key) el.previousElementSibling.style.setProperty('--c', colour(stories[key])); return }
      Array.prototype.forEach.call(el.children, function (li, i) {
        var s = stories[i]
        if (!/^[a-z0-9-]+$/.test(s.id)) return
        li.querySelector('a').href = 'https://news.promptuary.in/' + day + '/' + s.id + '/'
        li.querySelector('.dot').style.setProperty('--c', colour(s))
        li.querySelector('b').textContent = s.title
        li.querySelector('.gist').textContent = s.gist || s.whyRead
      })
    })
  }
  if (slots.length && window.fetch && 'IntersectionObserver' in window) {
    var latestIo = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting })) return
      latestIo.disconnect()
      fetch('https://news.promptuary.in/latest.json', { credentials: 'omit' })
        .then(function (r) { return r.ok ? r.json() : null })
        .then(function (edition) { if (edition) fillLatest(edition) })
        .catch(function () { /* offline: keep the edition in the page */ })
    }, { rootMargin: '700px 0px' })
    slots.forEach(function (el) { latestIo.observe(el) })
  }

  // ---- Scroll reveal, with a 40ms stagger within a group ----
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'))
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in') })
    return
  }
  items.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal') })
    el.style.transitionDelay = Math.min(siblings.indexOf(el), 8) * 40 + 'ms'
  })
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return
      var el = entry.target
      el.classList.add('in')
      io.unobserve(el)
      // Drop the stagger once revealed, so hover feedback is immediate.
      setTimeout(function () { el.style.transitionDelay = '' }, 900)
    })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  items.forEach(function (el) { io.observe(el) })
})()
