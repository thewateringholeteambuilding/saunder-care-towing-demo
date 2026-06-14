import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Star, Clock, Truck, Battery, Key, Fuel, Disc, Cable, ChevronDown } from 'lucide-react'

const SERVICES_GRID = [
  { title: 'Flatbed Towing', icon: Cable, desc: 'Sedans, trucks, SUVs, all-wheel-drive vehicles. Eight-point tie-downs on every load.' },
  { title: 'Emergency Roadside', icon: Truck, desc: 'Stranded on I-94 or a Fargo side street. We dispatch the closest available truck.' },
  { title: 'Jump Starts', icon: Battery, desc: 'Dead battery in a parking lot at 2 AM. We bring the jump pack to you.' },
  { title: 'Lockout Service', icon: Key, desc: 'Keys locked in the car. Non-destructive entry for most makes and models.' },
  { title: 'Fuel Delivery', icon: Fuel, desc: 'Ran dry between exits. We bring enough gas or diesel to reach the nearest station.' },
  { title: 'Winch-Out', icon: Disc, desc: 'Stuck in a ditch, snow bank, or field access road. Winched out without body damage.' },
]

const TESTIMONIALS = [
  {
    text: 'Slid into a snowbank on 45th Street during the January storm. Called Saunder Care and someone answered immediately. Driver had me pulled out and back on the road in under 30 minutes. Professional, fast, fair price.',
    name: 'Travis R.',
    role: 'West Fargo resident',
    date: 'January 2026',
  },
  {
    text: 'Battery died outside my apartment on a Sunday morning, negative 15 degrees. Most places I called either did not answer or quoted an hour wait. Saunder Care was there in about 20 minutes with a jump pack.',
    name: 'Megan L.',
    role: 'NDSU student',
    date: 'March 2026',
  },
  {
    text: 'Needed a flatbed for my truck from the dealership to my mechanic across town. They gave me a quote on the phone, showed up on time, loaded it carefully, and the invoice matched the quote. Will use again.',
    name: 'Derek W.',
    role: 'Fleet manager',
    date: 'November 2025',
  },
]

const FAQS = [
  {
    q: 'How fast can you reach me in Fargo?',
    a: 'Average arrival inside Fargo city limits is 20 minutes. West Fargo and Moorhead, 25 minutes. Highway calls between Fargo and Casselton or Dilworth, 30 to 45 minutes depending on conditions.',
  },
  {
    q: 'Do you tow in winter storms?',
    a: 'We dispatch in all conditions. If roads are closed by law enforcement, we stage as close as access allows and reach you the moment the road reopens. North Dakota winters are most of our business.',
  },
  {
    q: 'What does a tow cost?',
    a: 'Pricing depends on the vehicle, distance, and situation. We quote a price on the phone before the truck rolls. The invoice matches the quote. No hookup surprises, no mileage add-ons after the fact.',
  },
  {
    q: 'Do you work with insurance companies?',
    a: 'We work with all major auto insurance carriers and roadside assistance programs. We can bill them directly or provide an itemized receipt for your claim.',
  },
  {
    q: 'Can you tow all-wheel-drive vehicles?',
    a: 'Yes. AWD and 4WD vehicles go on the flatbed. We do not dolly-tow drivetrain-sensitive vehicles. Your transmission stays safe.',
  },
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      <Helmet>
        <title>Saunder Care Towing | 24/7 Towing in Fargo ND</title>
        <meta
          name="description"
          content="Saunder Care Towing Service, Fargo ND. 24/7 towing and roadside assistance. Flatbed towing, jumpstarts, lockouts, fuel delivery, winch-outs. Call (701) 809-9192."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* ===== HERO ===== */}
        <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center bg-steel-deep overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-16 md:pt-0 md:pb-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left: Copy */}
              <div className="animate-fade-up">
                <p className="iron-label mb-4">Fargo, ND</p>
                <h1 className="iron-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 leading-[0.92]">
                  FARGO ROADS.<br />
                  FARGO WEATHER.<br />
                  FARGO TOW TRUCK.
                </h1>
                <p className="font-body text-concrete text-base sm:text-lg max-w-lg leading-relaxed mb-8">
                  24/7 dispatch from 7th Street North. Flatbed towing, roadside assistance, jumpstarts, lockouts, and winch-outs across Fargo, West Fargo, Moorhead, and the I-94 corridor. 4.5 stars on Google.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <a href="tel:+17018099192" className="iron-btn">
                    <Phone size={16} />
                    (701) 809-9192
                  </a>
                  <Link to="/services" className="iron-btn iron-btn--ghost">
                    View Services
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Trust strip */}
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <div className="flex items-center gap-2">
                    <Star size={14} className="text-brass" />
                    <span className="font-sans text-xs text-concrete uppercase tracking-wider">4.5 Stars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-brass" />
                    <span className="font-sans text-xs text-concrete uppercase tracking-wider">24/7/365</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck size={14} className="text-brass" />
                    <span className="font-sans text-xs text-concrete uppercase tracking-wider">Flatbed Fleet</span>
                  </div>
                </div>
              </div>

              {/* Right: Photo */}
              <div className="relative animate-fade-up-delay-1">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1562751362-404243c2eea3?auto=format&fit=crop&w=800&q=80"
                    alt="Tow truck on road ready for dispatch"
                    className="w-full h-full object-cover ken-burns"
                    width={800}
                    height={1000}
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute bottom-4 right-4 bg-brass px-4 py-3 shadow-lg">
                  <span className="font-display text-steel-deep text-lg font-bold block leading-none">24/7</span>
                  <span className="font-sans text-steel-deep text-[0.6rem] uppercase tracking-wider">Dispatch</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SERVICES GRID ===== */}
        <section className="bg-steel-mid py-16 md:py-20 border-t border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">What We Do</p>
            <h2 className="iron-display text-3xl sm:text-4xl mb-10">
              EVERY CALL. EVERY CONDITION.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES_GRID.map((svc) => (
                <div
                  key={svc.title}
                  className="bg-steel-deep border border-steel-light p-6 group hover:border-brass-dim transition-colors duration-200"
                >
                  <svc.icon size={24} className="text-brass mb-4" />
                  <h3 className="font-display text-bone text-lg uppercase mb-2">{svc.title}</h3>
                  <p className="font-body text-concrete text-sm leading-relaxed">{svc.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link to="/services" className="iron-btn iron-btn--ghost">
                All Services
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section className="bg-steel-deep py-16 md:py-20 border-t border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">The Process</p>
            <h2 className="iron-display text-3xl sm:text-4xl mb-10">
              CALL. DISPATCH. TOW. DONE.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'You Call', body: 'A real person answers. Tell us where you are, what happened, and what vehicle.' },
                { step: '02', title: 'We Quote', body: 'Flat price on the phone. No estimates, no ranges. The number you hear is the number you pay.' },
                { step: '03', title: 'Truck Rolls', body: 'Closest available truck dispatches immediately. Average arrival in Fargo: 20 minutes.' },
                { step: '04', title: 'Resolved', body: 'Vehicle towed, battery jumped, door unlocked, or pulled from the ditch. Invoice matches the quote.' },
              ].map((item) => (
                <div key={item.step} className="border border-steel-light p-6">
                  <span className="font-display text-brass text-3xl font-bold opacity-30 block mb-3">{item.step}</span>
                  <h3 className="font-display text-bone text-lg uppercase mb-2">{item.title}</h3>
                  <p className="font-body text-concrete text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="bg-steel-mid py-16 md:py-20 border-t border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">From Fargo Drivers</p>
            <h2 className="iron-display text-3xl sm:text-4xl mb-10">
              4.5 STARS. REAL REVIEWS.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="bg-steel-deep border border-steel-light p-6 flex flex-col"
                >
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={14} className={s <= 4 ? 'text-brass fill-brass' : 'text-brass fill-brass'} />
                    ))}
                  </div>
                  <p className="font-body text-bone text-sm leading-relaxed flex-1 mb-4">
                    "{t.text}"
                  </p>
                  <div>
                    <span className="font-sans text-bone text-sm font-medium block">{t.name}</span>
                    <span className="font-sans text-concrete text-xs">{t.role} | {t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="bg-steel-deep py-16 md:py-20 border-t border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="iron-label mb-3">Common Questions</p>
              <h2 className="iron-display text-3xl sm:text-4xl mb-10">
                BEFORE YOU CALL.
              </h2>

              <div className="space-y-3">
                {FAQS.map((faq, i) => (
                  <div key={i} className="border border-steel-light">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-5 text-left group"
                      aria-expanded={openFaq === i}
                    >
                      <span className="font-sans text-bone text-sm font-medium pr-4">{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`text-brass flex-shrink-0 transition-transform duration-200 ${
                          openFaq === i ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-5">
                        <p className="font-body text-concrete text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== CTA BAND ===== */}
        <section className="bg-brass py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-steel-deep text-3xl sm:text-4xl font-bold uppercase mb-4">
              STRANDED? CALL NOW.
            </h2>
            <p className="font-body text-steel-deep/80 text-base max-w-xl mx-auto mb-6">
              24/7 dispatch from Fargo. Average arrival: 20 minutes. Quote on the phone before the truck rolls.
            </p>
            <a
              href="tel:+17018099192"
              className="inline-flex items-center gap-2 bg-steel-deep text-bone px-6 py-3 font-sans font-semibold text-sm uppercase tracking-wider hover:bg-steel-mid transition-colors"
            >
              <Phone size={16} />
              (701) 809-9192
            </a>
          </div>
        </section>
      </main>
    </>
  )
}
