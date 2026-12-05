// promptuary.in: look switcher, theme toggle and scroll reveals. No dependencies.
(function () {
  var root = document.documentElement
  var LOOKS = ['glass', 'retro', 'brutal']
  var darkQuery = matchMedia('(prefers-color-scheme: dark)')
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
    syncThemeColor()
  }

  // ---- Theme (light / dark; follows the system until the user picks) ----
  var themeBtn = document.querySelector('.theme-btn')
  function isDark() { return root.classList.contains('dark') }
  function applyTheme(dark) {
    root.classList.toggle('dark', dark)
    var label = dark ? 'Switch to light theme' : 'Switch to dark theme'
    themeBtn.setAttribute('aria-label', label)
    themeBtn.setAttribute('title', label)
    syncThemeColor()
  }
  function syncThemeColor() {
    if (!themeMeta) return
    themeMeta.setAttribute('content', getComputedStyle(document.body).backgroundColor)
  }

  document.addEventListener('click', function (event) {
    var lookBtn = event.target.closest('[data-look]')
    if (lookBtn) setLook(lookBtn.dataset.look, true)
  })
  themeBtn.addEventListener('click', function () {
    var next = !isDark()
    applyTheme(next)
    save('promptuary:theme', next ? 'dark' : 'light')
  })
  darkQuery.addEventListener('change', function (e) {
    var saved = read('promptuary:theme')
    if (saved !== 'dark' && saved !== 'light') applyTheme(e.matches)
  })
  moreQuery.addEventListener('change', function (e) { root.classList.toggle('high-contrast', e.matches) })

  setLook(root.dataset.style, false)
  applyTheme(isDark())

  // ---- Footer year ----
  var year = document.querySelector('[data-year]')
  if (year) year.textContent = String(new Date().getFullYear())

  // ---- Scroll reveal: fade + 14px rise, 40ms stagger within a group ----
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'))
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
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
