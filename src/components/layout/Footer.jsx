import { Link } from 'react-router'
import { navLinks } from '../../content/site'
import { contact } from '../../content/contact'
import { profile } from '../../content/profile'

export default function Footer() {
  return (
    <footer className="wrap pb-36 text-center">
      <div aria-hidden="true" className="fade-x" />
      <p className="t-lead mx-auto mt-14 max-w-[36em]">
        Marketing that is measured. {profile.headline}. Paid ads, SEO, tracking, AI web design, AI video, video editing, design and web.
      </p>
      <nav aria-label="Footer" className="mt-8">
        <ul className="flex flex-wrap justify-center gap-2">
          {[{ to: '/', label: 'Home' }, ...navLinks, { to: '/contact', label: 'Contact' }].map((l) => (
            <li key={l.to}><Link to={l.to} className="chip">{l.label}</Link></li>
          ))}
          <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="chip">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
        </ul>
      </nav>
      <p className="t-label mt-8">
        © {new Date().getFullYear()} {profile.name} · <a href={`mailto:${contact.email}`} className="link-u">{contact.email}</a> · <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="link-u whitespace-nowrap">WhatsApp {contact.whatsappLabel}<span className="sr-only"> (opens in a new tab)</span></a>
      </p>
    </footer>
  )
}
