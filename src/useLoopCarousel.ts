import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// The strip renders this many copies of the tiles. Whenever scrolling stops,
// the strip is shifted back to the middle copy, so it never reaches an end.
const CYCLES = 21
const MID_CYCLE = Math.floor(CYCLES / 2)

const mod = (n: number, m: number) => ((n % m) + m) % m

/**
 * A looping carousel driven by one native scroll container (the number strip).
 * The strip's scrollLeft is the only source of truth: the pages, the selected
 * tile and the current page are all derived from it in `sync`.
 */
export function useLoopCarousel(count: number) {
  const tileCount = count * CYCLES
  const stripRef = useRef<HTMLDivElement>(null)
  const pageRefs = useRef<(HTMLElement | null)[]>([])
  const [current, setCurrent] = useState(0)

  const s = useRef({
    selected: MID_CYCLE * count, // tile index at the centre of the strip
    target: MID_CYCLE * count, // tile index an arrow/tile click is heading to
    moving: false, // a programmatic smooth scroll is in progress
    touching: false,
    visible: [] as boolean[],
    idleTimer: 0,
  }).current

  const step = () => stripRef.current?.firstElementChild?.getBoundingClientRect().width ?? 0

  const leftFor = (tile: number) => {
    const strip = stripRef.current!
    return (tile + 0.5) * step() - strip.clientWidth / 2
  }

  const sync = useCallback(() => {
    const strip = stripRef.current
    const w = step()
    if (!strip || !w) return

    const progress = (strip.scrollLeft + strip.clientWidth / 2) / w - 0.5
    const centre = Math.round(progress)

    // Selected tile: written straight to the DOM so it lands in the same
    // frame as the scroll position.
    const tiles = strip.children
    if (!tiles[centre]?.firstElementChild?.hasAttribute('aria-current')) {
      tiles[s.selected]?.firstElementChild?.removeAttribute('aria-current')
      tiles[centre]?.firstElementChild?.setAttribute('aria-current', 'true')
    }
    s.selected = centre

    // Pages: each sits at its shortest wrapped distance from the centre.
    const half = count / 2
    // Every page is the same width, so it is read once, before any writes.
    const pageWidth = pageRefs.current[0]?.clientWidth ?? 0
    pageRefs.current.forEach((el, i) => {
      if (!el) return
      const d = mod(i - progress + half, count) - half
      // Half a pixel of tolerance, so a settled neighbour counts as off screen.
      const visible = Math.abs(d) * pageWidth < pageWidth - 0.5
      // A page that was already off screen and still is needs no update.
      if (!visible && s.visible[i] === false) return
      el.style.transform = `translate3d(${d * 100}%, 0, 0)`
      el.style.visibility = visible ? 'visible' : 'hidden'
      // A page that has just left the screen goes back to the top.
      if (!visible && s.visible[i]) el.scrollTop = 0
      s.visible[i] = visible
    })

    setCurrent(mod(centre, count))
  }, [count, s])

  // Scrolling has stopped: shift back to the middle copy of the tiles.
  const settle = useCallback(() => {
    window.clearTimeout(s.idleTimer)
    const strip = stripRef.current
    if (!strip || s.touching) return
    sync()
    const shift = Math.floor(s.selected / count) - MID_CYCLE
    if (shift !== 0) {
      strip.scrollLeft -= shift * count * step()
      sync()
    }
    s.target = s.selected
    s.moving = false
  }, [count, s, sync])

  const scrollToTile = useCallback(
    (tile: number) => {
      const strip = stripRef.current
      if (!strip) return
      s.target = Math.max(0, Math.min(tileCount - 1, tile))
      s.moving = true
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      strip.scrollTo({ left: leftFor(s.target), behavior: reduced ? 'auto' : 'smooth' })
    },
    [s, tileCount],
  )

  // Rapid calls add up: each one moves the target on from the previous target.
  const go = useCallback(
    (delta: number) => scrollToTile((s.moving ? s.target : s.selected) + delta),
    [s, scrollToTile],
  )

  useLayoutEffect(() => {
    const strip = stripRef.current
    if (!strip) return

    strip.scrollLeft = leftFor(s.selected)
    sync()

    const armIdle = () => {
      window.clearTimeout(s.idleTimer)
      s.idleTimer = window.setTimeout(settle, 150)
    }
    const onScroll = () => {
      sync()
      armIdle()
    }
    const onTouchStart = () => {
      s.touching = true
      s.moving = false
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length > 0) return
      s.touching = false
      armIdle()
    }
    const onWheel = () => {
      s.moving = false
    }

    strip.addEventListener('scroll', onScroll, { passive: true })
    strip.addEventListener('scrollend', settle)
    strip.addEventListener('touchstart', onTouchStart, { passive: true })
    strip.addEventListener('touchend', onTouchEnd)
    strip.addEventListener('touchcancel', onTouchEnd)
    strip.addEventListener('wheel', onWheel, { passive: true })

    // Keep the selected tile centred when the width changes.
    let width = strip.clientWidth
    const ro = new ResizeObserver(() => {
      if (strip.clientWidth === width) return
      width = strip.clientWidth
      strip.scrollLeft = leftFor(s.moving ? s.target : s.selected)
      sync()
    })
    ro.observe(strip)

    return () => {
      window.clearTimeout(s.idleTimer)
      strip.removeEventListener('scroll', onScroll)
      strip.removeEventListener('scrollend', settle)
      strip.removeEventListener('touchstart', onTouchStart)
      strip.removeEventListener('touchend', onTouchEnd)
      strip.removeEventListener('touchcancel', onTouchEnd)
      strip.removeEventListener('wheel', onWheel)
      ro.disconnect()
    }
  }, [s, settle, sync])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      e.preventDefault()
      go(e.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  return { stripRef, pageRefs, current, tileCount, go, scrollToTile }
}
