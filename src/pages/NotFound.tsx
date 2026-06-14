import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft, Phone } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Saunder Care Towing</title>
        <meta name="description" content="This page does not exist. Return to the Saunder Care Towing homepage or call (701) 809-9192." />
      </Helmet>

      <main id="main" tabIndex={-1} className="bg-steel-deep min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <span className="font-display text-brass text-7xl font-bold opacity-30 block mb-4">404</span>
          <h1 className="iron-display text-3xl mb-4">WRONG TURN.</h1>
          <p className="font-body text-concrete text-sm leading-relaxed mb-8">
            This page does not exist. If you need towing or roadside help, call us directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="iron-btn iron-btn--ghost">
              <ArrowLeft size={16} />
              Back to Home
            </Link>
            <a href="tel:+17018099192" className="iron-btn">
              <Phone size={16} />
              (701) 809-9192
            </a>
          </div>
        </div>
      </main>
    </>
  )
}
