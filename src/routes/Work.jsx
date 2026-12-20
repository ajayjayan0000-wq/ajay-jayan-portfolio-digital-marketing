import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import Page from '../components/ui/Page'
import PageHero from '../components/ui/PageHero'
import ClientMark from '../components/ui/ClientMark'
import Lightbox from '../components/ui/Lightbox'
import Gallery from '../components/ui/Gallery'
import { ArrowBadge } from '../components/ui/Button'
import { Img, MediaItem, VideoTile } from '../components/ui/Media'
import ClosingCta from '../components/sections/ClosingCta'
import { seo } from '../content/site'
import { visibleCaseStudies as clients, roleLabels } from '../content/caseStudies'
import { aiVideos } from '../content/aiVideos'
import { scrollToTarget } from '../lib/motion'

const num = (i) => String(i + 1).padStart(2, '0')

/** Smooth in-page jump through Lenis, keeping the URL hash in sync. */
function useJump() {
  const navigate = useNavigate()
  return (e, slug) => {
    e.preventDefault()
    const el = document.getElementById(slug)
    if (!el) return
    navigate({ hash: slug }, { replace: true, preventScrollReset: true, state: { inPage: true } })
    scrollToTarget(el)
    el.focus({ preventScroll: true })
  }
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    // Leaving the list (above the first / below the last) clears the indicator.
    const list = document.getElementById('client-list')
    const io2 = new IntersectionObserver(([en]) => { if (!en.isIntersecting) setActive(null) }, { rootMargin: '-40% 0px -55% 0px' })
    if (list) io2.observe(list)
    return () => { io.disconnect(); io2.disconnect() }
  }, [ids])
  return active
}

const claudeSites = clients.filter((c) => c.claudeSite)
const ids = clients.map((c) => c.slug)

/** Sticky row of client chips that tracks the section in view. */
function ClientTabs({ active, jump }) {
  const row = useRef(null)
  useEffect(() => {
    const chip = row.current?.querySelector('[aria-current]')
    if (chip) row.current.scrollTo({ left: chip.offsetLeft - (row.current.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])
  return (
    <nav aria-label="Client navigation" className="sticky top-0 z-30 bg-paper/95 py-3">
      <ol ref={row} className="no-scrollbar relative flex gap-2 overflow-x-auto px-[var(--margin)] xl:justify-center">
        {clients.map((c) => (
          <li key={c.slug} className="shrink-0">
            <a href={`#${c.slug}`} onClick={(e) => jump(e, c.slug)} aria-current={active === c.slug ? 'location' : undefined} className="chip -outline-offset-2">{c.client}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default function Work() {
  const jump = useJump()
  const active = useActiveSection(ids)

  return (
    <Page seo={seo.work}>
      <PageHero
        id="work-title"
        title="Our work."
        lead="Every client below is a performance marketing client. Ceramic Pro Bahrain and Autokraft UAE are SEO clients too. More clients and case-study detail are being added."
      >
        {/* Client index */}
        <nav aria-label="Client index" className="mt-9" data-reveal="fade">
          <ol className="flex flex-wrap items-center justify-center gap-y-4">
            {clients.map((c, i) => (
              <li key={c.slug} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="fade-y hidden h-9 md:block" />}
                <a href={`#${c.slug}`} onClick={(e) => jump(e, c.slug)} title={c.client} className="block px-5 md:px-7">
                  <ClientMark client={c} size={48} className="rounded-lg grayscale transition duration-300 hover:grayscale-0" />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHero>

      {claudeSites.length > 0 && (
        <section id="ai-work" aria-labelledby="ai-work-h" className="scroll-mt-4 pb-[var(--section-y)]">
          <div className="wrap">
            <h2 id="ai-work-h" className="t-h2 text-center" data-reveal="lines">Websites built with AI.</h2>
            <p className="t-lead mx-auto mt-4 max-w-[34em] text-center" data-reveal="fade">Designed and built with Claude. Open them and look around.</p>
            <ul className="mt-12 grid gap-5 lg:grid-cols-2" data-stagger>
              {claudeSites.map((c) => (
                <li key={c.slug}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="panel group block h-full overflow-hidden p-3">
                    <div className="overflow-hidden rounded-[16px]">
                      <Img {...c.claudeSite.shot} sizes="(min-width: 1024px) 43vw, 90vw" className="transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                    </div>
                    <div className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <h3 className="t-h3">{c.client}</h3>
                        <p className="t-body mt-1">{c.claudeSite.label}</p>
                        <span className="sr-only">(opens in a new tab)</span>
                      </div>
                      <ArrowBadge size={44} />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="ai-videos" aria-labelledby="ai-videos-h" className="scroll-mt-4 pb-[var(--section-y)]">
        <div className="wrap">
          <h2 id="ai-videos-h" className="t-h2 text-center" data-reveal="lines">Videos made with AI.</h2>
          <p className="t-lead mx-auto mt-4 max-w-[34em] text-balance text-center" data-reveal="fade">Short sample reels that each teach one idea. The shops and characters are made up.</p>
        </div>
        <div className="mx-auto mt-12 max-w-[96rem]">
          <Gallery label="Videos made with AI" caption="Select a reel to play it with sound." full>
            {aiVideos.map((v) => (
              <li key={v.src} className="w-[min(70vw,18rem)] shrink-0 snap-start lg:w-0 lg:min-w-0 lg:flex-1">
                <VideoTile src={v.src} poster={v.poster} alt={v.alt} width={v.width} height={v.height} className="rounded-[24px]" />
                <p className="t-label mt-4">{v.topic}</p>
                <h3 className="t-h3 mt-1">{v.title}</h3>
              </li>
            ))}
          </Gallery>
        </div>
      </section>

      <div id="client-list">
        <ClientTabs active={active} jump={jump} />
        {clients.map((c, i) => <ClientSection key={c.slug} c={c} i={i} />)}
      </div>

      <ClosingCta title="Need performance marketing for your brand?" />
    </Page>
  )
}

/** Marked Google screenshots for a client; each opens larger in the lightbox. */
function SeoResults({ c }) {
  const { query, note, items } = c.seoResults
  const [index, setIndex] = useState(null)
  const tiles = useRef([])
  const opener = useRef(null)
  const openAt = (i) => { opener.current = tiles.current[i]; setIndex(i) }
  const slides = items.map((r) => ({ image: r.image, title: `${r.value} ${r.label}`, issuer: `Google search: “${r.query || query}”` }))
  return (
    <div className="px-[var(--margin)] pt-6 lg:col-span-2">
      <div className="panel p-5 md:p-9">
        <h3 className="t-h2">SEO results on Google.</h3>
        {query && <p className="t-lead mt-3">Search: “{query}”</p>}
        <ul className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-5" data-stagger>
          {items.map((r, i) => (
            <li key={r.label}>
              <button ref={(el) => { tiles.current[i] = el }} type="button" onClick={() => openAt(i)} className="group block w-full overflow-hidden rounded-[16px] bg-ink">
                <Img {...r.image} sizes="(min-width: 1024px) 28vw, 86vw" className="transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                <span className="sr-only">Open larger</span>
              </button>
              <p className="t-h2 mt-5">{r.value}</p>
              <p className="t-body mt-1">{r.label}</p>
              {r.query && <p className="t-label mt-2">Search: “{r.query}”</p>}
            </li>
          ))}
        </ul>
        <p className="t-label mt-8">{note} Select an image to enlarge it.</p>
      </div>
      <Lightbox items={slides} index={index} onIndex={(i) => openAt(i)} onClose={() => setIndex(null)} returnFocusTo={opener} noun="result" />
    </div>
  )
}

const LOGO_TILES = ['bg-card-pale', 'bg-[#f4e9fb]', 'bg-[#e6f7e5]', 'bg-[#fbf4da]', 'bg-[#f9e7e8]']

/** Text on the left, a sideways-scrolling row of creative (or the logo) on the right. */
function ClientSection({ c, i }) {
  const details = [c.market, c.sector, c.period, c.engagement].filter(Boolean)
  return (
    <section
      id={c.slug}
      tabIndex={-1}
      aria-labelledby={`${c.slug}-h`}
      className="grid scroll-mt-4 items-center gap-8 pb-10 pt-20 outline-none md:pt-24 lg:grid-cols-[minmax(20rem,32%)_1fr] lg:gap-12"
    >
      <div className="px-[var(--margin)] lg:pr-0">
        <p className="t-label">Client {num(i)}</p>
        <h2 id={`${c.slug}-h`} className="t-h2 mt-2" data-reveal="lines">{c.client}</h2>
        {!c.confirmed && <p className="mt-3 font-medium text-danger">Draft — not confirmed</p>}
        <p className="t-lead mt-4" data-reveal="fade">{c.summary}</p>
        <p className="t-label mt-4">{details.join(' · ')}</p>
        <ul aria-label="Services" className="mt-5 flex flex-wrap gap-2">
          {c.services.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
        {c.claudeSite && (
          <a href={c.url} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex min-h-[52px] items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 font-medium text-white">
            Visit the {c.urlLabel?.toLowerCase() || 'website'}<span className="sr-only"> for {c.client} (opens in a new tab)</span>
            <ArrowBadge />
          </a>
        )}
        {c.url && !c.claudeSite && (
          <p className="mt-5 break-words">
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="link-u">
              {c.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        )}
        {c.roles.length > 0 && (
          <div className="mt-6">
            <h3 className="font-sans text-[1rem] text-muted">Role</h3>
            <ul className="mt-2 flex flex-col gap-1">
              {c.roles.map((r) => <li key={r.task} title={roleLabels[r.role]?.note}>{r.task} — <span className="font-medium">{roleLabels[r.role]?.label}</span></li>)}
            </ul>
          </div>
        )}
        {c.results.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-5">
            {c.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse">
                <dt className="t-label">{r.label}{r.source && <span className="block">Source: {r.source}</span>}</dt>
                <dd className="t-h2">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {c.media.length > 0 ? (
        <Gallery label={`${c.mediaLabel || 'Campaign creative'} for ${c.client}`} caption={`${c.mediaLabel || 'Campaign creative'} — ${c.client}`}>
          {c.media.map((m) => (
            <li key={m.src || m.label} className={`${m.width > m.height ? 'w-[min(84vw,44rem)]' : 'h-[23rem] md:h-[clamp(22rem,64svh,38rem)]'} shrink-0 snap-start overflow-hidden rounded-[24px] border border-[var(--line)]`} style={{ aspectRatio: m.width ? `${m.width}/${m.height}` : m.ratio }}>
              <MediaItem item={m} sizes={m.width > m.height ? '(min-width: 768px) 44rem, 84vw' : '(min-width: 768px) 32vw, 80vw'} className="h-full" />
            </li>
          ))}
        </Gallery>
      ) : (
        <div className="px-[var(--margin)] lg:pl-0">
          <div className={`flex h-[clamp(14rem,42svh,24rem)] items-center justify-center rounded-[24px] ${LOGO_TILES[i % LOGO_TILES.length]}`}>
            <ClientMark client={c} size={120} className="max-w-[70%] rounded-[20px]" />
          </div>
        </div>
      )}
      {c.seoResults && <SeoResults c={c} />}
    </section>
  )
}
