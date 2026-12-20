import Button from '../ui/Button'

/** Shared closing call to action. */
export default function ClosingCta({ title = 'Hiring, or need help with a campaign?' }) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="wrap flex flex-col items-center text-center">
        <h2 id="cta-title" className="t-h1 w-full max-w-[12em]" data-reveal="lines">{title}</h2>
        <div className="mt-9 flex flex-wrap justify-center gap-3" data-reveal="fade">
          <Button to="/contact">Get in touch</Button>
          <Button to="/work" variant="outline">See the work</Button>
        </div>
      </div>
    </section>
  )
}
