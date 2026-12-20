import { useRef } from 'react'
import Seo from './Seo'
import { usePageMotion } from '../../hooks/usePageMotion'

/** Route wrapper: sets SEO tags and runs declarative page motion. */
export default function Page({ seo, children, className = '' }) {
  const ref = useRef(null)
  usePageMotion(ref)
  return (
    <div ref={ref} className={className}>
      <Seo title={seo.title} description={seo.description} />
      {children}
    </div>
  )
}
