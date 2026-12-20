import { useEffect, useRef, useState } from 'react'
import Icon from './Icons'
import { prefersReducedMotion } from '../../lib/motion'

/**
 * Sideways gallery: swipe on touch, drag with a mouse, arrow buttons for everyone.
 * Vertical wheel and touch movement is left alone, so the page keeps scrolling.
 * `full`: a row across the whole page, with equal side margins and items aligned to the top.
 */
export default function Gallery({ label, caption, full = false, children }) {
  const ref = useRef(null)
  const drag = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  useEffect(() => {
    const el = ref.current
    const update = () => {
      const start = el.scrollLeft < 8
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8
      setEdge((p) => (p.start === start && p.end === end ? p : { start, end }))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => { el.removeEventListener('scroll', update); ro.disconnect() }
  }, [])

  // Move to the next / previous item, aligned with the row's left padding.
  const step = (dir) => {
    const el = ref.current
    const pad = parseFloat(getComputedStyle(el).paddingLeft)
    const left = el.getBoundingClientRect().left + pad
    const offsets = [...el.children].map((c) => c.getBoundingClientRect().left - left)
    const next = dir > 0 ? offsets.find((o) => o > 8) : offsets.filter((o) => o < -8).pop()
    if (next !== undefined) el.scrollBy({ left: next, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    if (e.target.closest('video')) return // leave the player's own controls (seek, volume) alone
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved) {
      if (Math.abs(dx) < 6) return
      d.moved = true
      ref.current.setPointerCapture(e.pointerId)
      ref.current.style.scrollSnapType = 'none'
    }
    ref.current.scrollLeft = d.left - dx
  }
  const endDrag = () => {
    if (!drag.current) return
    const { moved } = drag.current
    ref.current.style.scrollSnapType = ''
    // Keep `moved` until the click that follows the release has been swallowed.
    if (moved) setTimeout(() => { drag.current = null }, 0)
    else drag.current = null
  }
  const onClickCapture = (e) => {
    if (drag.current?.moved) { e.preventDefault(); e.stopPropagation() }
  }

  const scrollable = !(edge.start && edge.end)
  const btn = 'flex size-11 items-center justify-center rounded-full bg-ink text-green transition-opacity aria-disabled:opacity-30'
  return (
    <div className="min-w-0">
      <ul
        ref={ref}
        tabIndex={0}
        aria-label={label}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`no-scrollbar relative flex snap-x scroll-pl-[var(--margin)] gap-4 overflow-x-auto px-[var(--margin)] ${full ? 'items-start' : 'items-center lg:scroll-pl-1 lg:pl-1'} ${scrollable ? 'cursor-grab active:cursor-grabbing' : ''}`}
        data-stagger
      >
        {children}
      </ul>
      <div className={`mt-4 flex items-center justify-between gap-4 px-[var(--margin)] ${full ? '' : 'lg:pl-1'}`}>
        <p className="t-label">{caption}</p>
        {scrollable && (
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label={`Previous: ${label}`} aria-disabled={edge.start} onClick={() => step(-1)} className={btn}><Icon name="arrow" size={22} className="-rotate-[135deg]" /></button>
            <button type="button" aria-label={`Next: ${label}`} aria-disabled={edge.end} onClick={() => step(1)} className={btn}><Icon name="arrow" size={22} className="rotate-45" /></button>
          </div>
        )}
      </div>
    </div>
  )
}
