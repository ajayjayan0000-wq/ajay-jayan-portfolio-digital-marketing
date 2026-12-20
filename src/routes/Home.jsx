import Page from '../components/ui/Page'
import Icon from '../components/ui/Icons'
import SectionHeader from '../components/ui/SectionHeader'
import CardDeck from '../components/sections/CardDeck'
import LogoMarquee from '../components/sections/LogoMarquee'
import ClosingCta from '../components/sections/ClosingCta'
import { seo } from '../content/site'
import { profile } from '../content/profile'
import { visibleCaseStudies } from '../content/caseStudies'

const clients = visibleCaseStudies.filter((c) => c.confirmed)
const SPECIALISM_ICONS = ['target', 'search', 'spark', 'video', 'scissors', 'pen']

export default function Home() {
  return (
    <Page seo={seo.home}>
      {/* 1 — One-screen hero: statement, specialisms, page cards */}
      <section className="relative flex min-h-[max(100svh,560px)] flex-col overflow-clip pt-[var(--nav-h)] md:pt-[max(var(--nav-h),calc(22*var(--u)))]" aria-labelledby="hero-title">
        <div className="my-auto flex flex-col items-center px-[var(--margin)] py-6 text-center md:py-[calc(2.4*var(--u))]">
          <h1 id="hero-title" className="t-h1" data-reveal="lines">
            <span className="md:block">Good marketing gets attention.</span>{' '}
            <span className="md:block">Great marketing brings business.</span>
          </h1>
          <p className="t-lead mt-4 max-w-[31em]" data-reveal="fade">
            Performance marketing, SEO and the tracking that ties them together — for 10+ clients across the GCC, UAE and UK.
          </p>
          <ul aria-label="Specialisms" className="mt-6 flex flex-wrap items-center justify-center gap-y-3 text-muted md:mt-[calc(4*var(--u))]" data-reveal="fade">
            {profile.specialisms.map((s, i) => (
              <li key={s} className="flex items-center">
                {i > 0 && <span aria-hidden="true" className="fade-y hidden h-6 md:block" />}
                <span className="flex items-center gap-2 px-3 text-[0.9375rem] md:px-5"><Icon name={SPECIALISM_ICONS[i]} size={20} />{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <CardDeck />
      </section>

      {/* 2 — Highlights (CV facts, static) */}
      <section className="section" aria-labelledby="highlights-title">
        <div className="wrap">
          <SectionHeader id="highlights-title" label={`${profile.name} — ${profile.headline}`} title="The short version." />
          <dl className="mt-12 grid grid-cols-1 gap-y-9 sm:grid-cols-2 lg:grid-cols-5" data-stagger>
            {profile.highlights.map((h, i) => (
              <div key={h.label} className="relative flex flex-col-reverse items-center justify-end gap-2 px-5 text-center">
                <dt className="t-body max-w-[18ch] leading-snug">{h.label}</dt>
                <dd className="t-h2 whitespace-nowrap">{h.value}</dd>
                {i > 0 && <span aria-hidden="true" className="fade-y absolute inset-y-0 left-0 hidden lg:block" />}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3 — Client strip */}
      {clients.length > 0 && (
        <section className="pb-[var(--section-y)]" aria-labelledby="clients-title">
          <h2 id="clients-title" className="mb-6 text-center font-sans text-[1rem] text-muted">Clients — performance marketing &amp; SEO</h2>
          <LogoMarquee clients={clients} />
        </section>
      )}

      {/* 4 — Closing CTA */}
      <ClosingCta />
    </Page>
  )
}
