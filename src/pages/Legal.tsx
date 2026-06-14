import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy & Terms | Saunder Care Towing</title>
        <meta name="description" content="Privacy policy and terms of service for Saunder Care Towing Service, Fargo, ND." />
      </Helmet>

      <main id="main" tabIndex={-1} className="bg-steel-deep min-h-screen pt-12 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-sans text-sm text-concrete hover:text-brass transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1 className="iron-display text-3xl sm:text-4xl mb-10">PRIVACY & TERMS</h1>

          {/* Privacy */}
          <section className="mb-12">
            <h2 className="font-display text-bone text-xl uppercase mb-4">Privacy Policy</h2>
            <div className="space-y-4 font-body text-concrete text-sm leading-relaxed">
              <p>
                Saunder Care Towing Service ("we," "us," or "our") operates this website. This page informs you of our policies regarding the collection, use, and disclosure of personal information.
              </p>
              <h3 className="font-sans text-bone text-sm font-semibold uppercase tracking-wider mt-6 mb-2">Information We Collect</h3>
              <p>
                When you use our contact form, we collect the information you provide: name, phone number, email address, vehicle information, location, and your message. We use this information solely to respond to your towing or service request.
              </p>
              <h3 className="font-sans text-bone text-sm font-semibold uppercase tracking-wider mt-6 mb-2">Analytics</h3>
              <p>
                This site may use Google Analytics 4 to understand how visitors use the site. Analytics data is anonymized and does not identify individual users. You can opt out of analytics cookies using the cookie banner when you first visit the site.
              </p>
              <h3 className="font-sans text-bone text-sm font-semibold uppercase tracking-wider mt-6 mb-2">Data Sharing</h3>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share information with insurance companies only when you explicitly request us to process an insurance claim on your behalf.
              </p>
              <h3 className="font-sans text-bone text-sm font-semibold uppercase tracking-wider mt-6 mb-2">Contact</h3>
              <p>
                For privacy inquiries, contact us at (701) 809-9192 or visit us at 2822 7th St N, Fargo, ND 58102.
              </p>
            </div>
          </section>

          {/* Terms */}
          <section>
            <h2 className="font-display text-bone text-xl uppercase mb-4">Terms of Service</h2>
            <div className="space-y-4 font-body text-concrete text-sm leading-relaxed">
              <p>
                By using this website, you agree to these terms. This website is provided for informational purposes and to facilitate contact with Saunder Care Towing Service.
              </p>
              <h3 className="font-sans text-bone text-sm font-semibold uppercase tracking-wider mt-6 mb-2">Service Disclaimer</h3>
              <p>
                Towing and roadside assistance services are subject to availability, weather conditions, and road access. Quoted prices are provided in good faith and may change if the on-site situation differs materially from the description provided during the initial call. Any price changes are communicated and approved before additional work begins.
              </p>
              <h3 className="font-sans text-bone text-sm font-semibold uppercase tracking-wider mt-6 mb-2">Limitation of Liability</h3>
              <p>
                Saunder Care Towing Service is insured for vehicle damage during towing operations. Claims must be reported within 48 hours of service. Our liability is limited to the cost of repair for damage directly caused by our equipment or personnel during the towing process.
              </p>
              <p className="text-concrete/60 text-xs mt-8">
                Last updated: June 2026
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
