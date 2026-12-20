import Page from '../components/ui/Page'
import PageHero from '../components/ui/PageHero'
import Button from '../components/ui/Button'
import { seo } from '../content/site'

export default function NotFound() {
  return (
    <Page seo={seo.notFound}>
      <PageHero id="nf-title" title="No signal here." lead="Error 404. This page doesn’t exist, or it has moved." pill={false}>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/">Home</Button>
          <Button to="/work" variant="outline">See the work</Button>
        </div>
      </PageHero>
    </Page>
  )
}
