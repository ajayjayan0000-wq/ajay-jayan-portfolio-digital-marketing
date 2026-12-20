import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router'
import { refreshTriggers, scrollToTarget } from '../../lib/motion'

if (typeof window !== 'undefined' && 'scrollRestoration' in history) history.scrollRestoration = 'manual'

/**
 * On every route change: scroll to top (or to the #hash target once the lazy page has
 * rendered it), then refresh ScrollTriggers. The previous page's triggers are killed
 * when its GSAP context reverts on unmount (see usePageMotion).
 */
export default function ScrollManager() {
  const { pathname, hash, key, state } = useLocation()
  const inPage = Boolean(state?.inPage) // in-page jumps scroll themselves (smoothly)

  useLayoutEffect(() => {
    if (!hash && !inPage) scrollToTarget(0, { immediate: true })
  }, [pathname, hash, key, inPage])

  useEffect(() => {
    if (inPage) return
    let cancelled = false
    let tries = 0
    const id = hash ? decodeURIComponent(hash.slice(1)) : null

    const settle = () => {
      if (cancelled) return
      refreshTriggers()
      if (!id) return
      const el = document.getElementById(id)
      if (el) {
        // Jump close first (positions are stable: images carry width/height), then glide.
        scrollToTarget(el, { immediate: true })
        // Re-align once fonts/split text have settled the layout.
        requestAnimationFrame(() => !cancelled && scrollToTarget(el, { immediate: true }))
        document.fonts?.ready.then(() => setTimeout(() => {
          if (cancelled) return
          refreshTriggers()
          scrollToTarget(el, { immediate: true })
        }, 60))
      } else if (tries++ < 60) {
        setTimeout(settle, 50) // wait for the lazy route chunk to mount
      }
    }
    const t = setTimeout(settle, 30)
    return () => { cancelled = true; clearTimeout(t) }
  }, [pathname, hash, key, inPage])

  return null
}
