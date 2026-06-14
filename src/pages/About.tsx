import { Helmet } from 'react-helmet-async'
import { Phone, Star, Clock, Shield, MapPin, Truck } from 'lucide-react'

const CREDENTIALS = [
  { icon: Clock, label: '24/7/365 Dispatch', detail: 'Live dispatcher answers every call. Holidays, blizzards, 3 AM.' },
  { icon: Shield, label: 'Licensed & Insured', detail: 'ND DOT compliant, commercial liability coverage in force.' },
  { icon: Star, label: '4.5 Google Stars', detail: 'Rated by Fargo drivers who called us when it mattered.' },
  { icon: MapPin, label: '7th St N, Fargo', detail: 'Central dispatch for fast coverage across Fargo-Moorhead.' },
]

const OPERATING_PRINCIPLES = [
  { title: 'QUOTE FIRST', body: 'Price on the phone before the truck moves. No ranges, no estimates. A number.' },
  { title: 'INVOICE MATCH', body: 'The invoice matches the quote. If the situation changes on-site, we call you before doing anything extra.' },
  { title: 'DISPATCH, NOT SALES', body: 'When you call, the first thing we do is send a truck. Paperwork happens after you are safe.' },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Saunder Care Towing | Fargo ND</title>
        <meta
          name="description"
          content="Saunder Care Towing operates from 2822 7th St N in Fargo, ND. 24/7 towing and roadside assistance. 4.5 stars on Google. Licensed and insured."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">About</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              7TH STREET NORTH.<br />
              FARGO, NORTH DAKOTA.
            </h1>
          </div>
        </section>

        {/* Credentials strip */}
        <section className="bg-steel-mid py-12 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {CREDENTIALS.map((cred) => (
                <div key={cred.label} className="flex items-start gap-3">
                  <cred.icon size={20} className="text-brass flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-sans text-bone text-sm font-medium block">{cred.label}</span>
                    <span className="font-sans text-concrete text-xs">{cred.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story + photo */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div>
                <h2 className="iron-display text-2xl sm:text-3xl mb-6">
                  TOWING IN A PLACE<br />
                  WHERE WINTER TESTS<br />
                  EVERYTHING.
                </h2>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  Fargo winters hit negative 30 with windchill. I-94 drifts shut. Parking lots turn into ice rinks overnight. This is where we work.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  Saunder Care Towing Service operates from 2822 7th St N in Fargo. We run flatbed trucks, jump packs, winch equipment, and lockout tools 24 hours a day, 365 days a year.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed mb-6">
                  The name is the commitment: we take care of the call. Dispatch first. Quote second. Invoice matches. Every time.
                </p>
                <a href="tel:+17018099192" className="iron-btn text-xs">
                  <Phone size={14} />
                  (701) 809-9192
                </a>
              </div>

              <div className="space-y-4">
                <div className="aspect-[4/3] overflow-hidden border border-steel-light">
                  <img
                    src="https://images.unsplash.com/photo-1597404294360-feeeda04612e?auto=format&fit=crop&w=800&q=80"
                    alt="Tow truck garage interior"
                    className="w-full h-full object-cover"
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden border border-steel-light">
                  <img
                    src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=800&q=80"
                    alt="Mechanic working on vehicle engine"
                    className="w-full h-full object-cover"
                    width={800}
                    height={600}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Operating principles */}
        <section className="bg-steel-mid py-16 md:py-20 border-t border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">How We Operate</p>
            <h2 className="iron-display text-2xl sm:text-3xl mb-10">
              THREE RULES. EVERY CALL.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OPERATING_PRINCIPLES.map((p) => (
                <div key={p.title} className="bg-steel-deep border border-steel-light p-6">
                  <h3 className="font-display text-brass text-lg uppercase mb-3">{p.title}</h3>
                  <p className="font-body text-concrete text-sm leading-relaxed">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Equipment */}
        <section className="bg-steel-deep py-16 md:py-20 border-t border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <p className="iron-label mb-3">Equipment</p>
            <h2 className="iron-display text-2xl sm:text-3xl mb-6">
              WHAT ROLLS OUT.
            </h2>
            <ul className="space-y-4">
              {[
                'Flatbed tow trucks with eight-point tie-down systems',
                'Commercial-grade jump packs rated for diesel engines',
                'Truck-mounted winches for ditch and snow recovery',
                'Non-destructive lockout tool kits for most makes and models',
                'Fuel cans (unleaded and diesel) for interstate delivery',
                'Tire change equipment and portable air compressors',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Truck size={16} className="text-brass flex-shrink-0 mt-1" />
                  <span className="font-body text-concrete text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brass py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-steel-deep text-2xl font-bold uppercase">
                CALL SAUNDER CARE.
              </h2>
              <p className="font-body text-steel-deep/80 text-sm">
                Dispatch answers 24 hours a day from 7th St N in Fargo.
              </p>
            </div>
            <a href="tel:+17018099192" className="inline-flex items-center gap-2 bg-steel-deep text-bone px-6 py-3 font-sans font-semibold text-sm uppercase tracking-wider hover:bg-steel-mid transition-colors flex-shrink-0">
              <Phone size={16} />
              (701) 809-9192
            </a>
          </div>
        </section>
      </main>
    </>
  )
}
