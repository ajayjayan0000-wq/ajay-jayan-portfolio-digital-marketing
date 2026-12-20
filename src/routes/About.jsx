import Page from '../components/ui/Page'
import PageHero from '../components/ui/PageHero'
import SectionHeader from '../components/ui/SectionHeader'
import Placeholder from '../components/ui/Placeholder'
import ClosingCta from '../components/sections/ClosingCta'
import { seo } from '../content/site'
import { profile, education } from '../content/profile'
import { experience } from '../content/experience'

const markets = [
  { region: 'United Kingdom', detail: 'Marketing roles in London at Wahaca and Amphin Inc., and an MBA at Coventry University, London.' },
  { region: 'GCC & UAE', detail: 'Freelance campaigns for clients across GCC and UAE markets, including Bahrain and the UAE.' },
  { region: 'India', detail: 'Clients in Kerala, work with Design Cult, Kollam, and training at IPCS Global.' },
]

const ROLE_COLOURS = ['bg-card-blue', 'bg-card-red', 'bg-card-purple', 'bg-card-green']
const PRINCIPLE_TILES = ['bg-card-blue', 'bg-card-yellow', 'bg-card-green', 'bg-card-purple']

const portrait = (
  <div className="relative mt-12 w-[200px] lg:absolute lg:bottom-32 lg:right-[var(--margin)] lg:mt-0 lg:w-[calc(19*var(--u))]">
    <Placeholder label="PORTRAIT.JPG" ratio="4/5" note="Portrait — to come" />
    <span className="absolute -left-10 top-8 rounded-[20px_20px_5px] bg-green px-4 py-2 text-[1.0625rem]">Hello!</span>
  </div>
)

export default function About() {
  return (
    <Page seo={seo.about}>
      <PageHero
        id="about-title"
        title="About me."
        lead={profile.summary[0]}
        aside={portrait}
      >
        <ul aria-label="Specialisms" className="mt-8 flex max-w-[34rem] flex-wrap justify-center gap-2" data-reveal="fade">
          {profile.specialisms.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
      </PageHero>

      <section className="pb-[var(--section-y)] pt-8" aria-labelledby="summary-title">
        <div className="wrap flex max-w-[62rem] flex-col gap-6 text-center" data-stagger>
          <h2 id="summary-title" className="t-h2 mx-auto max-w-[20em]">A marketer who reads the numbers and makes the creative.</h2>
          {profile.summary.slice(1).map((p) => <p key={p} className="t-lead">{p}</p>)}
        </div>
      </section>

      {/* Experience: one panel per role, most recent first */}
      <section id="experience" className="scroll-mt-8 pb-[var(--section-y)]" aria-labelledby="experience-title">
        <div className="wrap">
          <SectionHeader id="experience-title" label="Experience" title="Four roles, most recent first." />
          <ol className="mt-12 flex flex-col gap-4">
            {experience.map((x, i) => (
              <li key={x.slug} className="panel grid gap-8 p-7 md:p-10 lg:grid-cols-[18rem_1fr] lg:gap-14">
                <div>
                  <span aria-hidden="true" className={`block h-10 w-[30px] rounded-[7px] ${ROLE_COLOURS[i]}`} />
                  <p className="mt-5 text-[1.125rem]">{x.start} — {x.end}</p>
                  <p className="t-label mt-1">{x.place}</p>
                </div>
                <div>
                  <h3 className="t-h2" data-reveal="lines">{x.title}</h3>
                  <p className="t-lead mt-3">{x.company}{x.type ? ` · ${x.type}` : ''}</p>
                  <ul className="mt-7">
                    {x.bullets.map((b, k) => (
                      <li key={b}>
                        {k > 0 && <span aria-hidden="true" className="fade-x block" />}
                        <p className="t-body max-w-[62ch] py-4">{b}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Education + languages */}
      <section className="pb-[var(--section-y)]" aria-labelledby="edu-title">
        <div className="wrap">
          <SectionHeader id="edu-title" label="Education" title="Study that keeps going." />
          <ul className="mt-12 grid gap-4 md:grid-cols-3" data-stagger>
            {education.map((e) => (
              <li key={e.degree} className="panel flex min-h-[13rem] flex-col justify-between gap-8 p-7">
                <p className="t-label">{e.year}</p>
                <div>
                  <h3 className="t-h3">{e.degree}</h3>
                  <p className="t-body mt-1">{e.school}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="t-lead mt-8 text-center">Languages: {profile.languages.join(', ')}</p>
        </div>
      </section>

      {/* International experience */}
      <section className="pb-[var(--section-y)]" aria-labelledby="intl-title">
        <div className="wrap">
          <SectionHeader id="intl-title" label="International experience" title="Three markets, one way of working." />
          <div className="mt-12 grid gap-y-10 md:grid-cols-3" data-stagger>
            {markets.map((m, i) => (
              <div key={m.region} className="relative px-6 text-center lg:px-10">
                {i > 0 && <span aria-hidden="true" className="fade-y absolute inset-y-0 left-0 hidden md:block" />}
                <h3 className="t-h3">{m.region}</h3>
                <p className="t-body mt-3">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title">
        <div className="wrap">
          <SectionHeader id="principles-title" label="Principles" title="How the work gets done." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-stagger>
            {profile.principles.map((p, i) => (
              <li key={p.title} className={`flex min-h-[20rem] flex-col justify-between gap-8 rounded-[24px] p-7 ${PRINCIPLE_TILES[i]}`}>
                <div className="t-h3 flex justify-between gap-4"><h3 className="t-h3 max-w-[11em]">{p.title}</h3><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span></div>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </Page>
  )
}
