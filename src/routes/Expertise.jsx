import { Link } from 'react-router'
import Page from '../components/ui/Page'
import PageHero from '../components/ui/PageHero'
import ClosingCta from '../components/sections/ClosingCta'
import { seo } from '../content/site'
import { services, leadership } from '../content/expertise'
import { caseStudies } from '../content/caseStudies'

// "Seen in": only confirmed case studies that match the service.
const confirmed = caseStudies.filter((c) => c.confirmed)
const SEEN_IN = {
  'performance-marketing': confirmed.filter((c) => c.services.includes('Performance marketing')),
  seo: confirmed.filter((c) => c.services.includes('SEO')),
  'web-design': confirmed.filter((c) => c.claudeSite),
}

const COLOURS = ['bg-card-blue', 'bg-card-red', 'bg-card-purple', 'bg-card-green', 'bg-card-yellow', 'bg-card-pale']

function ChipRow({ label, children }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:gap-4">
      <h3 className="font-sans text-[1rem] text-muted sm:pt-1.5">{label}</h3>
      <ul className="flex flex-wrap gap-2">{children}</ul>
    </div>
  )
}

function Service({ s, i }) {
  const seen = SEEN_IN[s.slug] || []
  return (
    <li>
      {i > 0 && <div aria-hidden="true" className="fade-x" />}
      <section id={s.slug} aria-labelledby={`${s.slug}-h`} className="grid scroll-mt-[var(--nav-h)] gap-7 py-10 md:py-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <span aria-hidden="true" className={`flex size-14 items-center justify-center rounded-2xl text-[1.125rem] font-medium text-ink ${COLOURS[i % COLOURS.length]}`}>{String(i + 1).padStart(2, '0')}</span>
          <h2 id={`${s.slug}-h`} className="t-h2 mt-5" data-reveal="lines">{s.title}</h2>
          <p className="t-lead mt-4 max-w-[26em]" data-reveal="fade">{s.body}</p>
        </div>
        <div className="flex flex-col gap-6 lg:pt-2" data-reveal="fade">
          {s.groups.map((g) => (
            <ChipRow key={g.label} label={g.label}>{g.items.map((t) => <li key={t} className="chip">{t}</li>)}</ChipRow>
          ))}
          {seen.length > 0 && (
            <ChipRow label="Seen in">
              {seen.map((c) => <li key={c.slug}><Link to={`/work#${c.slug}`} className="link-u inline-block py-1.5 pr-3">{c.client}</Link></li>)}
            </ChipRow>
          )}
        </div>
      </section>
    </li>
  )
}

export default function Expertise() {
  return (
    <Page seo={seo.expertise}>
      <PageHero id="expertise-title" title="Services." lead="Performance marketing, SEO, web design, poster design, video editing and AI — with the tracking to measure it all.">
        <nav aria-label="Services" className="mt-8" data-reveal="fade">
          <ol className="flex max-w-[46rem] flex-wrap justify-center gap-2">
            {services.map((s) => <li key={s.slug}><a href={`#${s.slug}`} className="chip">{s.title}</a></li>)}
          </ol>
        </nav>
      </PageHero>

      <ol className="wrap">{services.map((s, i) => <Service key={s.slug} s={s} i={i} />)}</ol>

      {/* Leadership — supporting */}
      <section className="pt-[var(--section-y)]" aria-labelledby="leadership-h">
        <div className="wrap text-center">
          <h2 id="leadership-h" className="font-sans text-[1rem] text-muted">Also — leadership</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">{leadership.map((l) => <li key={l} className="chip">{l}</li>)}</ul>
        </div>
      </section>

      <ClosingCta />
    </Page>
  )
}
