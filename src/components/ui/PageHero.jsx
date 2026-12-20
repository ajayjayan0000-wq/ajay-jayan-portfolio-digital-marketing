import Icon from './Icons'
import { contact } from '../../content/contact'

/** Pale pill at the bottom left of inner-page heroes (wide screens). */
function LinkedInPill() {
  return (
    <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="absolute bottom-9 left-[var(--margin)] hidden h-[72px] items-center gap-4 rounded-full bg-paper-2 px-6 text-left transition-colors hover:bg-card-pale xl:flex">
      <Icon name="linkedin" size={28} className="text-card-blue" />
      <span aria-hidden="true" className="fade-y h-8" />
      <span className="flex flex-col leading-tight">
        <span className="text-[0.75rem] text-muted">Connect</span>
        <span className="text-[1.125rem]">LinkedIn</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
      <Icon name="external" size={20} className="ml-4 text-muted" />
    </a>
  )
}

/** Centred, one-screen page hero. `aside` sits at the bottom right on wide screens. */
export default function PageHero({ id, title, lead, children, aside, pill = true }) {
  return (
    <section aria-labelledby={id} className="relative flex flex-col items-center px-[var(--margin)] pb-16 pt-[calc(var(--nav-h)+2.5rem)] text-center md:min-h-[100svh] md:pb-40 md:pt-[max(calc(var(--nav-h)+2rem),calc(29*var(--u)))]">
      <h1 id={id} className="t-h1 w-full max-w-[15em]" data-reveal="lines">{title}</h1>
      {lead && <p className="t-lead mt-4 max-w-[40em]" data-reveal="fade">{lead}</p>}
      {children}
      {pill && <LinkedInPill />}
      {aside}
    </section>
  )
}

/** Muted row of names separated by fading vertical rules. */
export function NameRow({ items, label }) {
  return (
    <ul aria-label={label} className="mt-9 flex flex-wrap items-center justify-center gap-y-4 text-[1.0625rem] text-muted" data-reveal="fade">
      {items.map((it, i) => (
        <li key={i} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="fade-y hidden h-7 md:block" />}
          <span className="px-4 md:px-7">{it}</span>
        </li>
      ))}
    </ul>
  )
}
