import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import SkipLink from './components/SkipLink'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceAreas from './pages/ServiceAreas'
import About from './pages/About'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

const NAV_HIDDEN_ROUTES = ['/legal']
const CTA_HIDDEN_ROUTES = ['/contact', '/legal']

function StickyMobileCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="tel:+17018099192"
      aria-label="Call Saunder Care Towing"
      className="md:hidden"
      style={{
        position: 'fixed',
        bottom: '1rem',
        left: '50%',
        transform: `translateX(-50%) translateY(${visible ? '0' : '120%'})`,
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        backgroundColor: 'var(--color-brass)',
        color: 'var(--color-steel-deep)',
        fontFamily: 'var(--font-display)',
        fontSize: '0.85rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        padding: '0.75rem 1.5rem',
        textDecoration: 'none',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
        whiteSpace: 'nowrap' as const,
      }}
    >
      <Phone size={15} />
      (701) 809-9192
    </a>
  )
}

function Layout() {
  const location = useLocation()
  const showNav = !NAV_HIDDEN_ROUTES.includes(location.pathname)
  const showCTA = !CTA_HIDDEN_ROUTES.includes(location.pathname)

  return (
    <>
      <SkipLink />
      <ScrollToTop />
      {showNav && <Nav />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service-areas" element={<ServiceAreas />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {showNav && <Footer />}
      {showCTA && <StickyMobileCTA />}
      <CookieBanner gaMeasurementId="G-XXXXXXXXXX" />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
