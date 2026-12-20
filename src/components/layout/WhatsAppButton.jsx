import { useLocation } from 'react-router'
import Icon from '../ui/Icons'
import { contact } from '../../content/contact'
import { profile } from '../../content/profile'

/** Round WhatsApp button, bottom right. On phones it sits above the email pill. */
export default function WhatsAppButton() {
  const { pathname } = useLocation()
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${profile.name} on WhatsApp (opens in a new tab)`}
      className={`fixed right-5 z-40 flex size-14 items-center justify-center rounded-full bg-ink text-green ring-1 ring-white/25 transition-transform duration-300 hover:scale-105 md:bottom-9 md:right-[var(--margin)] md:size-[72px] ${pathname === '/contact' ? 'bottom-5' : 'bottom-24'}`}
    >
      <Icon name="whatsapp" size={32} className="md:size-10" />
    </a>
  )
}
