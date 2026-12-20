import { Link } from 'react-router'
import ClientMark from '../ui/ClientMark'

/** Marquee of client marks linking to /work#slug. The duplicate set is hidden from AT. */
export default function LogoMarquee({ clients }) {
  if (!clients.length) return null
  const row = (dup) =>
    clients.map((c) => (
      <li key={(dup ? 'd-' : '') + c.slug} className={`flex shrink-0 items-center ${dup ? 'marquee-dup' : ''}`} aria-hidden={dup || undefined}>
        <Link to={`/work#${c.slug}`} tabIndex={dup ? -1 : undefined} className="group flex items-center gap-4 px-8 py-6 md:px-12">
          {c.logo && <ClientMark client={c} size={48} className="rounded-lg grayscale transition duration-300 group-hover:grayscale-0" />}
          <span className="whitespace-nowrap text-[1.125rem] text-muted transition-colors group-hover:text-ink">{c.client}</span>
        </Link>
        <span aria-hidden="true" className="fade-y h-9" />
      </li>
    ))
  return (
    <div className="marquee">
      <ul className="marquee-track" aria-label="Clients">{row(false)}{row(true)}</ul>
    </div>
  )
}
