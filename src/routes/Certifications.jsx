import { useRef, useState } from 'react'
import Page from '../components/ui/Page'
import PageHero, { NameRow } from '../components/ui/PageHero'
import Placeholder from '../components/ui/Placeholder'
import Lightbox from '../components/ui/Lightbox'
import ClosingCta from '../components/sections/ClosingCta'
import { seo } from '../content/site'
import { certifications } from '../content/certifications'

const issuers = ['CMI', 'Google', 'HubSpot Academy', 'Semrush Academy', 'IPCS Global']
const MATS = ['bg-card-blue', 'bg-card-red', 'bg-card-purple', 'bg-card-green', 'bg-card-yellow', 'bg-card-pale']

export default function Certifications() {
  const [index, setIndex] = useState(null)
  const tiles = useRef([])
  const opener = useRef(null)

  const openAt = (i) => { opener.current = tiles.current[i]; setIndex(i) }
  const onIndex = (i) => { opener.current = tiles.current[i]; setIndex(i) }

  return (
    <Page seo={seo.certifications}>
      <PageHero
        id="cert-title"
        title="Eight certificates, one shelf."
        lead="Strategy and leadership from the Chartered Management Institute; search, ads and inbound from Google, HubSpot and Semrush. Select any certificate to view it full size."
      >
        <NameRow label="Issuers" items={issuers} />
      </PageHero>

      <section aria-label="Certificate gallery">
        <ul className="wrap grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <li key={c.slug}>
              <button ref={(el) => { tiles.current[i] = el }} type="button" onClick={() => openAt(i)} aria-haspopup="dialog" className="group block w-full text-left">
                <span className="sr-only">View certificate: </span>
                <span className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[24px] p-6 transition-transform duration-300 ease-out group-hover:-translate-y-2 ${MATS[i % MATS.length]}`}>
                  {c.image ? (
                    <img
                      src={c.image.thumb}
                      width={c.image.thumbWidth}
                      height={c.image.thumbHeight}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain"
                    />
                  ) : (
                    <Placeholder as="span" label={c.placeholderLabel} ratio="4/3" note="Certificate image — to come" />
                  )}
                </span>
                <span className="mt-4 flex justify-between gap-4 px-2">
                  <span>
                    <span className="block text-[1.125rem] font-medium leading-snug tracking-[-0.02em]">{c.title}</span>
                    <span className="t-label mt-1 block">{c.issuer}{c.issued ? ` · ${c.issued}` : ''}</span>
                  </span>
                  <span aria-hidden="true" className="t-label">{String(i + 1).padStart(2, '0')}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Lightbox items={certifications} index={index} onIndex={onIndex} onClose={() => setIndex(null)} returnFocusTo={opener} />
      <ClosingCta />
    </Page>
  )
}
