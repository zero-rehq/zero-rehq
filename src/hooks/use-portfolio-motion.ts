import { useEffect, useRef } from 'react'

export function usePortfolioMotion() {
  const site = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = site.current
    const canvas = stage.current
    const bar = progress.current
    const hero = canvas?.parentElement
    if (!root || !canvas || !bar || !hero) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let scrollDirty = true
    let bounds: DOMRect | null = null
    let offset: { x: number; y: number } | null = null

    const update = () => {
      frame = 0
      if (document.hidden) return
      if (scrollDirty) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const value =
          max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
        bar.style.transform = `scaleX(${value})`
        scrollDirty = false
      }
      if (
        offset &&
        fine.matches &&
        !reduced.matches &&
        root.dataset.input !== 'keyboard'
      ) {
        canvas.style.transform = `translate3d(${offset.x * 4}px, ${offset.y * 3}px, 0)`
      } else {
        canvas.style.removeProperty('transform')
      }
    }
    const schedule = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(update)
    }
    const onScroll = () => {
      scrollDirty = true
      bounds = null
      schedule()
    }
    const resetPointer = () => {
      offset = null
      canvas.style.removeProperty('transform')
    }
    const onEnter = () => {
      bounds = hero.getBoundingClientRect()
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !fine.matches || reduced.matches)
        return
      root.dataset.input = 'pointer'
      // Dragging the comparison slider: keep the stage still so the pointer
      // maps to a stable position.
      if (event.buttons !== 0) {
        offset = null
        schedule()
        return
      }
      bounds ??= hero.getBoundingClientRect()
      const clamp = (value: number) => Math.min(1, Math.max(-1, value))
      offset = {
        x: clamp(((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
        y: clamp(((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
      }
      schedule()
    }
    const onKey = () => {
      root.dataset.input = 'keyboard'
      resetPointer()
    }
    const onPointerDown = () => {
      root.dataset.input = 'pointer'
    }
    const syncPreferences = () => {
      root.dataset.reduced = String(reduced.matches)
      resetPointer()
      bounds = null
      onScroll()
    }
    const onVisibility = () => {
      root.dataset.suspended = String(document.hidden)
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      resetPointer()
      if (!document.hidden) onScroll()
    }
    const onResize = () => {
      bounds = null
      onScroll()
    }

    root.dataset.input = 'pointer'
    root.dataset.suspended = String(document.hidden)
    syncPreferences()
    const observer = new ResizeObserver(onResize)
    observer.observe(root)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('keydown', onKey, true)
    document.addEventListener('visibilitychange', onVisibility)
    root.addEventListener('pointerdown', onPointerDown, { passive: true })
    hero.addEventListener('pointerenter', onEnter, { passive: true })
    hero.addEventListener('pointermove', onMove, { passive: true })
    hero.addEventListener('pointerleave', resetPointer, { passive: true })
    reduced.addEventListener('change', syncPreferences)
    fine.addEventListener('change', syncPreferences)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('keydown', onKey, true)
      document.removeEventListener('visibilitychange', onVisibility)
      root.removeEventListener('pointerdown', onPointerDown)
      hero.removeEventListener('pointerenter', onEnter)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', resetPointer)
      reduced.removeEventListener('change', syncPreferences)
      fine.removeEventListener('change', syncPreferences)
      resetPointer()
      delete root.dataset.input
      delete root.dataset.reduced
      delete root.dataset.suspended
    }
  }, [])

  return { site, stage, progress }
}
