import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './Navbar'

// Decorative: if the chunk fails to load, render nothing instead of crashing the page.
const StarsCanvas = lazy(() => import('./canvas/StarCanvas').catch(() => ({ default: () => null })))

const Layout = ({ children }) => {
  // The hero is opaque and fills the first screen, so stars are not visible until the page scrolls.
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0)

  useEffect(() => {
    const onScroll = () => setScrolled(true)
    window.addEventListener('scroll', onScroll, { once: true, passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className='relative z-0'>
      <Navbar />
      {children}
      {scrolled && <Suspense fallback={null}><StarsCanvas /></Suspense>}
    </div>
  )
}

export default Layout
