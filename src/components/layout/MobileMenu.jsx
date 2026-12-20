import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { navLinks } from '../../content/site'
import Icon from '../ui/Icons'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { lockScroll, unlockScroll, motionNow, prefersReducedMotion } from '../../lib/motion'

const links = [{ to: '/', label: 'Home' }, ...navLinks, { to: '/contact', label: 'Contact' }]

/** Side drawer over a blurred page: focus trap, Escape to close, scroll lock. */
export default function MobileMenu({ open, onClose, returnTo }) {
  const ref = useRef(null)
  const panel = useRef(null)
  const closeBtn = useRef(null)
  const [mounted, setMounted] = useState(open)

  useEffect(() => {
    if (open) setMounted(true)
  }, [open])

  useEffect(() => {
    if (!mounted) return
    const el = ref.current
    const gsap = prefersReducedMotion() ? null : motionNow()?.gsap
    if (open) {
      lockScroll()
      if (gsap) {
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.25 })
        gsap.fromTo(panel.current, { xPercent: -100 }, { xPercent: 0, duration: 0.5, ease: 'expo.out' })
      }
      return () => unlockScroll()
    }
    if (!gsap) { setMounted(false); return }
    const tw = gsap.to(el, { opacity: 0, duration: 0.3, onComplete: () => setMounted(false) })
    return () => tw.kill()
  }, [open, mounted])

  useFocusTrap(ref, open && mounted, { onEscape: onClose, initialFocus: closeBtn, returnTo })

  if (!mounted) return null

  return (
    <div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      className="fixed inset-0 z-[70] bg-paper/40 backdrop-blur-md lg:hidden"
    >
      <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close menu" className="absolute right-5 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-paper-2">
        <Icon name="close" size={20} />
      </button>
      <nav ref={panel} aria-label="Mobile" className="flex h-full w-[78%] max-w-[24rem] flex-col justify-center overflow-y-auto bg-gradient-to-b from-white from-40% to-[#eeeeee] px-12 py-10">
        <ul>
          {links.map((l, i) => (
            <li key={l.to}>
              {i > 0 && <span aria-hidden="true" className="fade-x block" />}
              <NavLink
                to={l.to}
                end={l.to === '/'}
                onClick={onClose}
                className={({ isActive }) => `block py-4 text-center text-[1.25rem] ${isActive ? 'font-medium text-ink' : 'text-body'}`}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
