import { useEffect } from 'react'
import { loadMotion, setLenis, prefersReducedMotion, afterFirstPaint } from '../../lib/motion'

/**
 * One Lenis instance, driven by the GSAP ticker and feeding ScrollTrigger.
 * Created after first paint (never delays content). Off for reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return
    let teardown = null
    let cancelled = false
    const cancelIdle = afterFirstPaint(() => {
      loadMotion().then(({ gsap, ScrollTrigger, Lenis }) => {
        if (cancelled) return
        const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: false, autoRaf: false })
        setLenis(lenis)
        lenis.on('scroll', ScrollTrigger.update)
        const tick = (time) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)
        teardown = () => {
          gsap.ticker.remove(tick)
          lenis.destroy()
          setLenis(null)
        }
      })
    })
    return () => { cancelled = true; cancelIdle(); teardown?.() }
  }, [])
  return null
}
