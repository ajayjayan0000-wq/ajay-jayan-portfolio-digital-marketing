import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import Icon from '../ui/Icons'
import { contact } from '../../content/contact'
import { profile } from '../../content/profile'

/** Floating black pill: email or copy the address. Tucks away on scroll down. */
export default function Dock() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 80 || y < lastY - 6) setHidden(false)
      else if (y > lastY + 6) setHidden(true)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setHidden(false), [pathname])
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(t)
  }, [copied])

  // The contact page already shows the address, and the pill would cover the form on phones.
  if (pathname === '/contact') return null

  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true) } catch { window.location.href = `mailto:${contact.email}` }
  }
  const btn = 'flex h-11 w-9 shrink-0 md:w-11 items-center justify-center rounded-full text-[#a3a8ad] transition-colors hover:text-green focus-visible:outline-green'

  return (
    <div
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 bottom-5 z-40 mx-auto flex h-16 w-[calc(100%-40px)] max-w-[30rem] items-center rounded-full bg-ink pl-2 pr-3 text-white transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:bottom-9 md:h-[72px] ${hidden ? 'translate-y-[200%]' : ''}`}
    >
      <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green font-display text-[1.125rem] font-medium text-ink md:h-[52px] md:w-[52px]">{profile.initials}</span>
      <p aria-live="polite" className="min-w-0 flex-1 truncate pl-2.5 text-[clamp(0.8rem,4vw,1rem)] font-medium tracking-[-0.03em] md:pl-4 md:text-[1.25rem]">
        {copied ? 'Email copied!' : 'Hey! Take my email with you'}
      </p>
      <a href={`mailto:${contact.email}`} aria-label={`Email ${profile.name}`} className={btn}><Icon name="mail" size={22} /></a>
      <span aria-hidden="true" className="mx-1 h-7 w-px bg-white/30" />
      <button type="button" onClick={copy} aria-label="Copy email address" className={btn}><Icon name={copied ? 'check' : 'copy'} size={22} /></button>
    </div>
  )
}
