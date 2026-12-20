import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/motion'

const SignalField = lazy(() => import('./SignalField'))

/** 3D only on capable desktops: wide screen, fine pointer, no reduced motion, no data saver, enough cores/memory, WebGL. */
function canUse3D() {
  if (typeof window === 'undefined') return false
  if (prefersReducedMotion()) return false
  if (!window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return false
  const nav = navigator
  if (nav.connection?.saveData) return false
  if ((nav.hardwareConcurrency || 4) < 4) return false
  if (nav.deviceMemory && nav.deviceMemory < 4) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Hero background. The static SVG always renders first (and stays on mobile, low-power
 * devices and reduced motion). On capable desktops the 3D field is lazy-loaded after
 * first paint and idle time, then fades in over the SVG; it pauses when off-screen.
 */
export default function HeroVisual() {
  const wrap = useRef(null)
  const [use3D, setUse3D] = useState(false)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!canUse3D()) return
    const go = () => setUse3D(true)
    const id = 'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 1500)
    return () => ('cancelIdleCallback' in window ? cancelIdleCallback(id) : clearTimeout(id))
  }, [])

  useEffect(() => {
    if (!use3D || !wrap.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [use3D])

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none absolute inset-0 text-ink">
      {/* Static SVG fallback: a plain image file, so it costs no script work. */}
      <img
        src="/images/signal-field.svg"
        alt=""
        width="1000"
        height="1000"
        decoding="async"
        fetchPriority="low"
        className={`absolute right-0 top-[var(--nav-h)] h-[46%] w-full object-cover opacity-45 transition-opacity duration-1000 [mask-image:linear-gradient(90deg,transparent,#000_45%)] md:w-[62%] md:opacity-60 ${ready ? '!opacity-0' : ''}`}
      />
      {use3D && (
        <div
          className={`absolute right-0 top-[var(--nav-h)] h-[58%] w-[66%] transition-opacity duration-1000 [mask-image:linear-gradient(90deg,transparent,#000_40%)] ${ready ? 'opacity-100' : 'opacity-0'}`}
        >
          <Suspense fallback={null}>
            <SignalField active={visible} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
    </div>
  )
}
