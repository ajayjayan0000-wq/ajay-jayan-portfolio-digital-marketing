import { useLayoutEffect } from 'react'
import { loadMotion, motionNow, prefersReducedMotion, isFirstView, endFirstView, afterFirstPaint } from '../lib/motion'

/**
 * Declarative page motion. Mark elements with data attributes:
 *  data-reveal="lines"   masked line-by-line text reveal
 *  data-reveal="fade"    short rise + fade
 *  data-reveal="clip"    clip-path image reveal
 *  data-stagger          children rise in sequence
 *  data-parallax="0.12"  subtle scroll parallax (fraction of height)
 *
 * Content is fully visible in the markup. Animations run only when motion is allowed;
 * on the first page view, elements already on screen are left as they are. Everything is
 * reverted (ScrollTriggers killed) when the page unmounts.
 */
function setup({ gsap, ScrollTrigger, SplitText }, root, skipVisible) {
  const inView = (el) => skipVisible && el.getBoundingClientRect().top < window.innerHeight
  const st = (el, start = 'top 88%') => ({ trigger: el, start, once: true })

  return gsap.context(() => {
    root.querySelectorAll('[data-reveal="lines"]').forEach((el) => {
      if (inView(el)) return
      try {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'line',
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1.05, ease: 'expo.out', stagger: 0.08, scrollTrigger: st(el) }),
        })
      } catch {
        /* leave text as is */
      }
    })

    root.querySelectorAll('[data-reveal="fade"]').forEach((el) => {
      if (inView(el)) return
      gsap.from(el, { y: 24, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: st(el) })
    })

    root.querySelectorAll('[data-reveal="clip"]').forEach((el) => {
      if (inView(el)) return
      gsap.fromTo(
        el,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out', scrollTrigger: st(el, 'top 92%'), clearProps: 'clipPath' },
      )
    })

    root.querySelectorAll('[data-stagger]').forEach((el) => {
      if (inView(el) || !el.children.length) return
      gsap.from(el.children, { y: 28, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, scrollTrigger: st(el) })
    })

    gsap.matchMedia().add('(min-width: 768px)', () => {
      root.querySelectorAll('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax) || 0.1
        gsap.fromTo(
          el,
          { yPercent: amt * 50 },
          { yPercent: -amt * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
    })

    // Positions depend on fonts and images: refresh once they settle.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, root)
}

export function usePageMotion(scope) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root || prefersReducedMotion()) { endFirstView(); return }

    let ctx = null
    let cancelled = false
    const skipVisible = isFirstView()
    endFirstView()

    const core = motionNow()
    if (core) {
      // Already loaded (any later route change): set up before paint — no flash.
      ctx = setup(core, root, skipVisible)
      return () => ctx?.revert()
    }
    // First load: content paints immediately; motion attaches when the browser is idle.
    const cancelIdle = afterFirstPaint(() => {
      loadMotion().then((m) => { if (!cancelled) ctx = setup(m, root, true) })
    })
    return () => { cancelled = true; cancelIdle(); ctx?.revert() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
