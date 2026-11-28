const setupBrunoReturnDock = () => {
  const lang = ['es', 'ca', 'en'].includes(document.documentElement.lang) ? document.documentElement.lang : 'es'
  const slug = (location.pathname.match(/(atelier|linea|arista|vermut|fisio|ceramica)/) || [])[1]
  const t = {
              es: { back: 'Portfolio de Bruno', backLabel: 'Volver al portfolio de Bruno Murua', sketch: 'Ver boceto', title: 'Así lo pensé', wireframe: 'Boceto', alt: 'Boceto de la estructura de esta web', range: 'Comparar boceto y web', close: 'Cerrar boceto' },
              ca: { back: 'Portfolio d’en Bruno', backLabel: 'Torna al portfolio d’en Bruno Murua', sketch: 'Veure esbós', title: 'Així ho vaig pensar', wireframe: 'Esbós', alt: 'Esbós de l’estructura d’aquest web', range: 'Comparar esbós i web', close: 'Tanca l’esbós' },
              en: { back: 'Bruno’s portfolio', backLabel: 'Back to Bruno Murua’s portfolio', sketch: 'See sketch', title: 'The thinking behind it', wireframe: 'Sketch', alt: 'Sketch of this website’s structure', range: 'Compare sketch and website', close: 'Close sketch' },
            }[lang]
  const css = document.createElement('style')
  css.textContent = `.bm-dock{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;gap:8px;align-items:center;transition:transform .24s cubic-bezier(.23,1,.32,1),opacity .24s cubic-bezier(.23,1,.32,1)}.bm-dock[data-hidden="true"]{transform:translateY(calc(100% + 24px));opacity:0}.bm-dock[data-edge="top"][data-hidden="true"]{transform:translateY(calc(-100% - 24px))}.bm-dock a,.bm-dock button{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:6px 16px 6px 6px;border:0;border-radius:999px;background:rgba(28,29,33,.88);color:#f3f1ea;font:600 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif;text-decoration:none;box-shadow:0 6px 24px rgba(0,0,0,.18);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);cursor:pointer}.bm-dock button{padding:6px 16px}.bm-dock b{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#2f4cf5;color:#fff;font:800 13px/1 system-ui,sans-serif;letter-spacing:-.04em}.bm-dock :is(a,button):hover{background:rgba(28,29,33,.97)}.bm-dock :is(a,button):focus-visible,.bm-sk :is(button,[role=slider]):focus-visible{outline:3px solid #ff6b3d;outline-offset:3px}.bm-sk{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;padding:24px;background:rgba(16,18,24,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}.bm-sk-card{position:relative;width:min(1200px,100%);background:#f3f1ea;color:#1c1d21;border-radius:16px;padding:18px;box-shadow:0 24px 80px rgba(0,0,0,.35);font:16px/1.5 system-ui,sans-serif;opacity:1;transform:none;transition:opacity .2s cubic-bezier(.23,1,.32,1),transform .2s cubic-bezier(.23,1,.32,1)}@starting-style{.bm-sk-card{opacity:0;transform:translateY(10px)}}.bm-sk-head{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:12px}.bm-sk-head h2{margin:0;font:700 clamp(18px,2.2vw,24px)/1.2 system-ui,sans-serif}.bm-sk-head button{min-width:44px;min-height:44px;border-radius:50%;border:1px solid #c9c3b6;background:transparent;font:600 22px/1 system-ui;cursor:pointer;color:#1c1d21}.bm-sk-stage{position:relative;aspect-ratio:16/10;border-radius:10px;overflow:hidden;background:#fff;touch-action:none}.bm-sk-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}.bm-sk-stage .bm-sk-top{clip-path:inset(0 calc(100% - var(--bm-pos,50%)) 0 0)}.bm-sk-handle{position:absolute;top:0;bottom:0;left:var(--bm-pos,50%);width:44px;margin-left:-22px;display:grid;place-items:center;cursor:ew-resize}.bm-sk-handle::before{content:"";position:absolute;top:0;bottom:0;left:21px;width:2px;background:#2f4cf5}.bm-sk-handle span{position:relative;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#2f4cf5;color:#fff;font:700 16px/1 system-ui}.bm-sk-labels{display:flex;justify-content:space-between;margin-top:10px;font:600 15px/1.2 system-ui;color:#4a4a52}@media (prefers-reduced-motion:reduce){.bm-dock,.bm-sk-card{transition:none}}@media (max-width:480px){.bm-dock .bm-dock-label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.bm-dock a{padding-right:12px}}@media print{.bm-dock{display:none}}`
  document.head.append(css)
  const dock = document.createElement('div')
  dock.className = 'bm-dock'
  const a = document.createElement('a')
  a.className = 'bm-return'
  a.href = '/?lang=' + lang
  a.setAttribute('aria-label', t.backLabel)
  a.innerHTML = '<b aria-hidden="true">b/m</b><span aria-hidden="true">← </span>'
  const lab = document.createElement('span')
  lab.className = 'bm-dock-label'
  lab.textContent = t.back
  a.append(lab)
  dock.append(a)
  let opener = null
  if (slug) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'bm-sketch-open'
    btn.textContent = t.sketch
    btn.addEventListener('click', () => open(btn))
    dock.append(btn)
  }
  document.body.append(dock)
  let candidates = []
  const collect = () => { candidates = [...document.body.querySelectorAll('*')].filter((el) => !dock.contains(el) && !el.closest('.bm-sk') && ['fixed', 'sticky'].includes(getComputedStyle(el).position)) }
  const placeDock = () => {
    const fixed = candidates.filter((el) => {
      const cs = getComputedStyle(el)
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.height > 0
    }).map((el) => el.getBoundingClientRect())
    const bottomBars = fixed.filter((r) => r.top > innerHeight * 0.5)
    const lift = (bottomBars.length ? innerHeight - Math.min(...bottomBars.map((r) => r.top)) + 12 : 16) + 'px'
    const spots = [
      { edge: 'bottom', left: '16px', right: '', top: '', bottom: lift },
      { edge: 'bottom', left: 'auto', right: '16px', top: '', bottom: lift },
      { edge: 'top', left: 'auto', right: '16px', top: '16px', bottom: 'auto' },
      { edge: 'top', left: '16px', right: '', top: '16px', bottom: 'auto' },
    ]
    const apply = (s) => { dock.style.left = s.left; dock.style.right = s.right; dock.style.top = s.top; dock.style.bottom = s.bottom; dock.dataset.edge = s.edge }
    const hidden = dock.dataset.hidden
    dock.dataset.hidden = 'false'
    let chosen = spots[0]
    for (const s of spots) {
      apply(s)
      const d = dock.getBoundingClientRect()
      if (!fixed.some((r) => !(r.right <= d.left || r.left >= d.right || r.bottom <= d.top || r.top >= d.bottom))) { chosen = s; break }
    }
    apply(chosen)
    dock.dataset.hidden = hidden || 'false'
  }
  collect()
  placeDock()
  addEventListener('resize', () => { collect(); placeDock() }, { passive: true })
  function open(from) {
    opener = from
    const wrap = document.createElement('div')
    wrap.className = 'bm-sk'
    wrap.innerHTML = '<div class="bm-sk-card" role="dialog" aria-modal="true" aria-labelledby="bm-sk-title"><div class="bm-sk-head"><h2 id="bm-sk-title"></h2><button type="button" class="bm-sk-close">×</button></div><div class="bm-sk-stage"><img alt="" class="bm-sk-web"><img alt="" class="bm-sk-top"><div class="bm-sk-handle" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span aria-hidden="true">↔</span></div></div><div class="bm-sk-labels"><span></span><span></span></div></div>'
    wrap.querySelector('h2').textContent = t.title
    const close = wrap.querySelector('.bm-sk-close')
    close.setAttribute('aria-label', t.close)
    wrap.querySelector('.bm-sk-web').src = '/studies/' + slug + '-' + lang + '.png'
    const top = wrap.querySelector('.bm-sk-top')
    top.src = '/media/sketch-' + slug + '.webp'
    top.alt = t.alt
    const [l1, l2] = wrap.querySelectorAll('.bm-sk-labels span')
    l1.textContent = t.wireframe
    l2.textContent = 'Web'
    const stage = wrap.querySelector('.bm-sk-stage')
    const handle = wrap.querySelector('.bm-sk-handle')
    handle.setAttribute('aria-label', t.range)
    const set = (v) => { v = Math.max(0, Math.min(100, Math.round(v))); stage.style.setProperty('--bm-pos', v + '%'); handle.setAttribute('aria-valuenow', String(v)); handle.setAttribute('aria-valuetext', v + '%') }
    set(50)
    const fromX = (x) => { const r = stage.getBoundingClientRect(); set(((x - r.left) / r.width) * 100) }
    stage.addEventListener('pointerdown', (e) => { stage.setPointerCapture(e.pointerId); fromX(e.clientX) })
    stage.addEventListener('pointermove', (e) => { if (stage.hasPointerCapture(e.pointerId)) fromX(e.clientX) })
    handle.addEventListener('keydown', (e) => {
      const v = Number(handle.getAttribute('aria-valuenow'))
      const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 }[e.key]
      if (step) { set(v + step); e.preventDefault() } else if (e.key === 'Home') { set(0); e.preventDefault() } else if (e.key === 'End') { set(100); e.preventDefault() }
    })
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const shut = () => { document.removeEventListener('keydown', onKey, true); wrap.remove(); document.documentElement.style.overflow = prevOverflow; opener?.focus() }
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); shut(); return }
      if (e.key !== 'Tab') return
      const items = [close, handle]
      const i = items.indexOf(document.activeElement)
      e.preventDefault()
      items[(i + (e.shiftKey ? items.length - 1 : 1)) % items.length].focus()
    }
    document.addEventListener('keydown', onKey, true)
    close.addEventListener('click', shut)
    wrap.addEventListener('click', (e) => { if (e.target === wrap) shut() })
    document.body.append(wrap)
    close.focus()
  }
  let last = scrollY
  let frame = 0
  addEventListener('scroll', () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      const y = scrollY
      placeDock()
      dock.dataset.hidden = String(y > last && y > 240 && !dock.contains(document.activeElement))
      last = y
    })
  }, { passive: true })
  dock.addEventListener('focusin', () => { dock.dataset.hidden = 'false' })
};
setupBrunoReturnDock();
