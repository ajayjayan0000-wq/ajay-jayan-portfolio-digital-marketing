// Lightweight motion helpers. GSAP, ScrollTrigger, SplitText and Lenis live in
// ./motionCore.js and are loaded after first paint, so they never delay content.

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ---- Lazy motion core ----
let core = null
let corePromise = null
/** Load the motion libraries (once). Resolves to { gsap, ScrollTrigger, SplitText, Lenis }. */
export function loadMotion() {
  if (core) return Promise.resolve(core)
  if (!corePromise) corePromise = import('./motionCore').then((m) => (core = m))
  return corePromise
}
/** The motion core if it has already loaded, otherwise null (callers then skip animation). */
export const motionNow = () => core

// ---- First load ----
// On the very first page view, anything already in the viewport is shown immediately
// (no reveal), so the largest paint is never held back by an animation.
let firstView = true
export const isFirstView = () => firstView
export const endFirstView = () => { firstView = false }

// ---- Single Lenis instance (set by SmoothScroll) ----
let lenisInstance = null
export const setLenis = (l) => { lenisInstance = l }
export const getLenis = () => lenisInstance

/** Refresh ScrollTrigger positions if the motion core is loaded. */
export const refreshTriggers = () => core?.ScrollTrigger.refresh()

/** Scroll to an element or y position — through Lenis when active. */
export function scrollToTarget(target, { immediate = false, offset } = {}) {
  const navOffset = offset ?? -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72) - 16
  // Resolve to an absolute y from the live layout (robust while lazy content settles).
  const y = typeof target === 'number' ? target : target ? Math.max(0, target.getBoundingClientRect().top + window.scrollY + navOffset) : 0
  const lenis = getLenis()
  if (lenis) {
    lenis.resize() // the lazy page may have just changed the document height
    lenis.scrollTo(y, { immediate, duration: 1.1, force: true })
    return
  }
  window.scrollTo({ top: y, behavior: immediate || prefersReducedMotion() ? 'instant' : 'smooth' })
}

/** Lock / unlock page scrolling (menus, lightbox). */
let lockCount = 0
export function lockScroll() {
  lockCount += 1
  if (lockCount > 1) return
  getLenis()?.stop()
  const sbw = window.innerWidth - document.documentElement.clientWidth
  document.documentElement.style.overflow = 'hidden'
  if (sbw > 0) document.body.style.paddingRight = `${sbw}px`
}
export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount > 0) return
  document.documentElement.style.overflow = ''
  document.body.style.paddingRight = ''
  getLenis()?.start()
}

/**
 * Run `fn` once, after first paint, on the visitor's first interaction (scroll, wheel,
 * touch, pointer move, key) — or after `fallbackMs` if there is none. Keeps the motion
 * libraries entirely out of the initial load.
 */
const INTERACTIONS = ['scroll', 'wheel', 'touchstart', 'pointermove', 'pointerdown', 'keydown']
export function afterFirstPaint(fn, fallbackMs = 6000) {
  let done = false
  let timer
  const run = (e) => {
    // A gallery snapping into place also fires "scroll"; only page scrolling counts.
    if (done || (e?.type === 'scroll' && e.target !== document)) return
    done = true
    cleanup()
    fn()
  }
  const cleanup = () => {
    clearTimeout(timer)
    INTERACTIONS.forEach((e) => window.removeEventListener(e, run, { capture: true }))
  }
  const raf = requestAnimationFrame(() => {
    INTERACTIONS.forEach((e) => window.addEventListener(e, run, { capture: true, passive: true }))
    timer = setTimeout(run, fallbackMs)
  })
  return () => {
    done = true
    cancelAnimationFrame(raf)
    cleanup()
  }
}
