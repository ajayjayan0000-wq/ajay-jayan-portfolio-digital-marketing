import { useRef, useState } from 'react'
import { Link } from 'react-router'
import DotGlyph from '../ui/DotGlyph'
import { navLinks } from '../../content/site'

// Four pages plus Contact, so the fan keeps its five cards with About me in the middle.
const CARDS = [...navLinks, { to: '/contact', label: 'Contact' }]
const COLOURS = ['bg-card-blue', 'bg-card-red', 'bg-card-purple', 'bg-card-green', 'bg-card-yellow']
const LAYERS = [2, 1, 5, 4, 3] // overlap order in the fan
const N = CARDS.length
const isPhone = () => window.matchMedia('(max-width: 767px)').matches

/**
 * The page cards. Desktop: a fan. Phone: a deck you swipe, where tapping a side card
 * brings it to the middle and tapping the middle card opens its page.
 */
export default function CardDeck() {
  const [active, setActive] = useState(0)
  const startX = useRef(0)
  const go = (d) => setActive((a) => (a + d + N) % N)

  return (
    <nav
      aria-label="Pages"
      className="deck w-full"
      onTouchStart={(e) => { startX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
      }}
    >
      {[-4.6, 4.6].map((f) => <span key={f} aria-hidden="true" className="deck-slot deck-blank bg-card-pale" style={{ '--fan': f }} />)}
      <ul>
        {CARDS.map((l, i) => {
          const pos = ((i - active + 2 + N) % N) - 2
          const no = String(i + 1).padStart(2, '0')
          return (
            <li key={l.to}>
              <Link
                to={l.to}
                className="deck-slot"
                data-far={Math.abs(pos) > 1 || undefined}
                style={{ '--fan': i - 2, '--pos': pos, '--dist': Math.abs(pos), zIndex: LAYERS[i] }}
                onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setActive(i) }}
                onClick={(e) => { if (pos !== 0 && isPhone()) { e.preventDefault(); setActive(i) } }}
              >
                <span className={`deck-card ${COLOURS[i]}`}>
                  <span className="flex justify-between"><span>{l.label}</span><span aria-hidden="true">{no}</span></span>
                  <DotGlyph name={l.to.slice(1)} className="mx-auto w-[62%]" />
                  <span aria-hidden="true" className="text-center text-[0.68em] font-normal">ajayjayan-{no}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
