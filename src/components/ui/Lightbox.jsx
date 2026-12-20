import { useEffect, useRef, useState } from 'react'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { lockScroll, unlockScroll, motionNow, prefersReducedMotion } from '../../lib/motion'
import Placeholder from './Placeholder'

/**
 * Accessible in-house lightbox (no library).
 * aria-modal dialog · focus trap · focus returned to the opening tile · Esc / ← / →
 * · prev/next + counter · scroll lock · swipe · overlay click closes · smooth open/close.
 */
export default function Lightbox({ items, index, onClose, onIndex, returnFocusTo, noun = 'certificate' }) {
  const open = index !== null
  const root = useRef(null)
  const stage = useRef(null)
  const closeBtn = useRef(null)
  const [visible, setVisible] = useState(open)
  const touch = useRef(null)
  const lastIndex = useRef(index)
  if (open) lastIndex.current = index
  const current = items[lastIndex.current ?? 0]
  const count = items.length

  useEffect(() => { if (open) setVisible(true) }, [open])

  // Open / close animation + scroll lock
  useEffect(() => {
    if (!visible) return
    const el = root.current
    const gsap = prefersReducedMotion() ? null : motionNow()?.gsap
    const reduce = !gsap
    if (open) {
      lockScroll()
      if (!reduce) {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' })
        gsap.fromTo(stage.current, { y: 24, scale: 0.98 }, { y: 0, scale: 1, duration: 0.5, ease: 'expo.out' })
      }
      return () => unlockScroll()
    }
    if (reduce) { setVisible(false); return }
    const tw = gsap.to(el, { autoAlpha: 0, duration: 0.25, ease: 'power2.in', onComplete: () => setVisible(false) })
    return () => tw.kill()
  }, [open, visible])

  const prev = () => onIndex((index - 1 + count) % count)
  const next = () => onIndex((index + 1) % count)

  // Arrow keys (Esc and Tab handled by the focus trap)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
      if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  // Cross-fade the image when the index changes
  useEffect(() => {
    const gsap = prefersReducedMotion() ? null : motionNow()?.gsap
    if (!open || !gsap || !stage.current) return
    gsap.fromTo(stage.current.querySelector('[data-slide]'), { autoAlpha: 0.2 }, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' })
  }, [index, open])

  useFocusTrap(root, open && visible, { onEscape: onClose, initialFocus: closeBtn, returnTo: returnFocusTo })

  if (!visible || !current) return null

  const onTouchStart = (e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)()
  }

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-[80] flex flex-col bg-paper/95 backdrop-blur-md"
      onClick={(e) => { if (e.target === e.currentTarget || e.target.dataset.overlay) onClose() }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="wrap flex h-[var(--nav-h)] shrink-0 items-center justify-between gap-4">
        <p className="t-label" aria-live="polite">
          {String((index ?? 0) + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </p>
        <button ref={closeBtn} type="button" onClick={onClose} className="-mr-2 flex items-center gap-3 p-2 hover:text-muted">
          Close
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.25" /></svg>
        </button>
      </div>

      <div data-overlay="true" className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
        <figure ref={stage} className="flex max-h-full w-full max-w-[min(1200px,100%)] flex-col items-center">
          <div data-slide className="flex min-h-0 w-full items-center justify-center">
            {current.image ? (
              <img
                src={current.image.src}
                srcSet={current.image.srcSet}
                sizes="(min-width: 1024px) 1200px, 100vw"
                width={current.image.width}
                height={current.image.height}
                alt={current.image.alt || `Certificate: ${current.title}, ${current.issuer}`}
                className="h-auto max-h-[calc(100svh-var(--nav-h)*2-5rem)] w-auto max-w-full rounded-2xl border border-[var(--line)] bg-white object-contain"
              />
            ) : (
              <div className="w-full max-w-[560px]"><Placeholder label={current.placeholderLabel} ratio="4/3" note="Certificate image — to come" /></div>
            )}
          </div>
          <figcaption className="mt-5 text-center">
            <p id="lightbox-title" className="t-h3">{current.title}</p>
            <p className="t-label mt-2">{current.issuer}{current.issued ? ` · ${current.issued}` : ''}</p>
          </figcaption>
        </figure>

        {count > 1 && (
          <>
            <button type="button" onClick={prev} aria-label={`Previous ${noun}`} className="absolute left-2 top-1/2 hidden -translate-y-1/2 p-4 hover:text-muted md:block md:left-6">
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M26 14H3M11 5l-9 9 9 9" stroke="currentColor" strokeWidth="1.25" /></svg>
            </button>
            <button type="button" onClick={next} aria-label={`Next ${noun}`} className="absolute right-2 top-1/2 hidden -translate-y-1/2 p-4 hover:text-muted md:block md:right-6">
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M2 14h23M17 5l9 9-9 9" stroke="currentColor" strokeWidth="1.25" /></svg>
            </button>
          </>
        )}
      </div>

      <div className="wrap flex h-[var(--nav-h)] shrink-0 items-center justify-between md:justify-center">
        <button type="button" onClick={prev} className="p-2 md:hidden" aria-label={`Previous ${noun}`}>← Prev</button>
        <p className="t-label hidden md:block">Esc to close · ← → to browse</p>
        <button type="button" onClick={next} className="p-2 md:hidden" aria-label={`Next ${noun}`}>Next →</button>
      </div>
    </div>
  )
}
