import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { motionNow, prefersReducedMotion } from '../../lib/motion'

/**
 * Short pale wipe on route change (~600ms total). Purely decorative: the new page renders
 * immediately underneath and never waits for this. Skipped on first load and reduced motion.
 */
export default function RouteWipe() {
  const ref = useRef(null)
  const { pathname } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    const gsap = motionNow()?.gsap
    if (prefersReducedMotion() || !gsap || !ref.current) return
    const el = ref.current
    const tl = gsap.timeline()
    tl.set(el, { display: 'block', transformOrigin: '50% 100%', scaleY: 0 })
      .to(el, { scaleY: 1, duration: 0.26, ease: 'power3.in' })
      .set(el, { transformOrigin: '50% 0%' })
      .to(el, { scaleY: 0, duration: 0.34, ease: 'power3.out' })
      .set(el, { display: 'none' })
    return () => { tl.kill(); gsap.set(el, { display: 'none' }) }
  }, [pathname])

  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden bg-card-pale" />
}
