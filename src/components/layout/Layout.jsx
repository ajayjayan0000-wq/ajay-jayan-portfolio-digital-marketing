import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Nav from './Nav'
import Footer from './Footer'
import Dock from './Dock'
import WhatsAppButton from './WhatsAppButton'
import SmoothScroll from './SmoothScroll'
import ScrollManager from './ScrollManager'
import RouteWipe from './RouteWipe'

function RouteFallback() {
  // Reserve the viewport so the footer doesn't jump up while a route chunk loads.
  return <div className="min-h-[100svh]" aria-busy="true" />
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <SmoothScroll />
      <ScrollManager />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Dock />
      <WhatsAppButton />
      <RouteWipe />
    </>
  )
}
