import { Helmet } from 'react-helmet-async'
import { Phone, MapPin } from 'lucide-react'

const AREAS = [
  { name: 'Fargo', detail: 'Home base. 7th St N dispatch. Average arrival: 20 minutes.', primary: true },
  { name: 'West Fargo', detail: 'Sheyenne corridor, Veterans Blvd, I-94 exits 63 through 67.', primary: true },
  { name: 'Moorhead, MN', detail: 'Across the river. 8th St, Center Ave, I-94 Minnesota side.', primary: true },
  { name: 'Dilworth, MN', detail: 'Highway 10 corridor, residential and commercial areas.', primary: false },
  { name: 'Horace', detail: 'County Road 17 south, residential developments.', primary: false },
  { name: 'Mapleton', detail: 'I-94 westbound between Fargo and Casselton.', primary: false },
  { name: 'Casselton', detail: 'I-94 exit 38, Cass County. 30 to 40 minute response.', primary: false },
  { name: 'Harwood', detail: 'North of Fargo along US-81, Cass County.', primary: false },
  { name: 'Argusville', detail: 'Interstate 29 north corridor.', primary: false },
  { name: 'Kindred', detail: 'Highway 46 south, Cass County.', primary: false },
  { name: 'Barnesville, MN', detail: 'Highway 10 east toward Detroit Lakes. 40 minute response.', primary: false },
  { name: 'Glyndon, MN', detail: 'US-10 and Highway 9 corridor east of Moorhead.', primary: false },
]

export default function ServiceAreas() {
  return (
    <>
      <Helmet>
        <title>Service Areas | Saunder Care Towing, Fargo ND</title>
        <meta
          name="description"
          content="Saunder Care Towing serves Fargo, West Fargo, Moorhead, Dilworth, Horace, Mapleton, Casselton, and surrounding Cass/Clay County areas. Call (701) 809-9192."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Header */}
        <section className="relative bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=60"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover opacity-10"
              width={1400}
              height={600}
              loading="eager"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Coverage</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              FARGO-MOORHEAD.<br />
              AND BEYOND.
            </h1>
            <p className="font-body text-concrete text-base sm:text-lg max-w-2xl leading-relaxed">
              We dispatch from 2822 7th St N in Fargo. Primary coverage: Fargo, West Fargo, Moorhead. Extended coverage: Cass County, Clay County, and the I-94 / I-29 corridors.
            </p>
          </div>
        </section>

        {/* Map + towns */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Map embed */}
            <div className="aspect-video border border-steel-light mb-12 overflow-hidden">
              <iframe
                title="Saunder Care Towing service area map"
                src="https://maps.google.com/maps?q=2822+7th+St+N+Fargo+ND+58102&t=&z=11&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Area grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {AREAS.map((area) => (
                <div
                  key={area.name}
                  className={`p-5 border ${
                    area.primary
                      ? 'border-brass bg-steel-mid'
                      : 'border-steel-light bg-steel-deep'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={14} className={area.primary ? 'text-brass' : 'text-concrete'} />
                    <h3 className={`font-display text-lg uppercase ${
                      area.primary ? 'text-brass' : 'text-bone'
                    }`}>
                      {area.name}
                    </h3>
                    {area.primary && (
                      <span className="font-sans text-[0.6rem] text-steel-deep bg-brass px-1.5 py-0.5 uppercase tracking-wider font-semibold ml-auto">
                        Primary
                      </span>
                    )}
                  </div>
                  <p className="font-body text-concrete text-sm leading-relaxed">{area.detail}</p>
                </div>
              ))}
            </div>

            {/* Long-distance note */}
            <div className="mt-10 bg-steel-mid border border-steel-light p-6 max-w-2xl">
              <h3 className="font-display text-bone text-lg uppercase mb-2">Long-Distance Transport</h3>
              <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                Need a vehicle moved between cities? Fargo to Bismarck, Grand Forks, Sioux Falls, or Minneapolis. Call for a flat-rate quote on long-distance flatbed transport.
              </p>
              <a href="tel:+17018099192" className="iron-btn text-xs">
                <Phone size={14} />
                Get a Long-Distance Quote
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
