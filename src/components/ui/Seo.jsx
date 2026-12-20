import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SITE_URL, SHARE_IMAGE } from '../../content/site'

function setMeta(selector, attr, key, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/** Updates the tags already in index.html for the current route (no duplicates). */
export default function Seo({ title, description }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`
    document.title = title
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_URL}${SHARE_IMAGE}`)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    const canonical = document.head.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', url)
  }, [title, description, pathname])
  return null
}
