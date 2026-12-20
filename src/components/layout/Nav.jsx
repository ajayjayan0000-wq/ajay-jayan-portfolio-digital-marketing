import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { navLinks } from '../../content/site'
import MobileMenu from './MobileMenu'
import Icon from '../ui/Icons'
import { ArrowBadge } from '../ui/Button'

/**
 * Logo, centred links, contact button. On Home the links stay out of the way until the
 * visitor scrolls, because the card deck is the navigation there.
 * Hides on scroll down, reappears on scroll up.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  const navRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const delta = y - lastY
      const focusInside = navRef.current?.contains(document.activeElement)
      if (y < 120 || focusInside) setHidden(false)
      else if (delta > 6) setHidden(true)
      else if (delta < -6) setHidden(false)
      lastY = y
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setHidden(false) }, [pathname])

  const showLinks = pathname !== '/' || scrolled

  return (
    <>
      <header
        ref={navRef}
        onFocus={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${scrolled ? 'bg-paper/95' : ''} ${hidden && !open ? '-translate-y-full' : ''}`}
      >
        <nav aria-label="Main" className="wrap grid h-[var(--nav-h)] grid-cols-[1fr_auto_1fr] items-center gap-4">
          <button
            ref={menuButton}
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-paper-2 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" size={22} />
          </button>

          <Link to="/" aria-label="Ajay Jayan — home" className="justify-self-center font-display text-[1.75rem] font-medium leading-[0.82] tracking-[-0.05em] lg:justify-self-start">
            Ajay<br />Jayan
          </Link>

          <ul className={`hidden items-center gap-9 transition-opacity duration-300 lg:flex xl:gap-12 ${showLinks ? '' : 'invisible opacity-0'}`}>
            {[{ to: '/', label: 'Home' }, ...navLinks].map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `relative block py-2 transition-colors hover:text-ink ${isActive ? 'font-medium text-ink' : 'text-muted'}`}>
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && (
                        <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 flex justify-center gap-1">
                          <span className="h-[5px] w-[5px] rounded-full bg-ink/45" />
                          <span className="h-[5px] w-[5px] rounded-full bg-ink/15" />
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link to="/contact" aria-label="Get in touch" className="group flex items-center gap-3 justify-self-end text-[1.125rem]">
            <span className="hidden lg:inline">Get in touch</span>
            <ArrowBadge size={44} />
          </Link>
        </nav>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} returnTo={menuButton} />
    </>
  )
}
