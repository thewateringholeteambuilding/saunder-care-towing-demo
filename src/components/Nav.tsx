import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Services', path: '/services' },
  { label: 'Service Areas', path: '/service-areas' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-steel-deep/95 backdrop-blur-sm border-b border-steel-light' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-brass flex items-center justify-center">
              <span className="font-display font-bold text-steel-deep text-sm leading-none">SC</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-bone text-sm font-semibold uppercase tracking-wider leading-none">
                Saunder Care
              </span>
              <span className="block font-sans text-concrete text-[0.6rem] uppercase tracking-[0.25em] leading-none mt-0.5">
                Towing
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-200 ${
                  location.pathname === link.path
                    ? 'text-brass'
                    : 'text-concrete hover:text-bone'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+17018099192"
              className="iron-btn text-xs py-2 px-4"
            >
              <Phone size={14} />
              (701) 809-9192
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-bone p-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-steel-mid border-t border-steel-light py-4 px-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-3 px-4 font-sans text-sm uppercase tracking-wider ${
                  location.pathname === link.path
                    ? 'text-brass font-semibold'
                    : 'text-bone'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+17018099192"
              className="iron-btn mt-4 mx-4 w-[calc(100%-2rem)] justify-center text-xs"
            >
              <Phone size={14} />
              (701) 809-9192
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
