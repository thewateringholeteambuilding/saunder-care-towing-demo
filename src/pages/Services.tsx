import { Helmet } from 'react-helmet-async'
import { Phone } from 'lucide-react'

const SERVICES = [
  {
    id: 'flatbed-towing',
    title: 'Flatbed Towing',
    photo: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=600&q=80',
    alt: 'Vehicle on flatbed tow truck',
    body: 'Sedans, trucks, SUVs, sports cars, and all-wheel-drive vehicles loaded onto the flatbed with eight-point tie-downs. No dolly towing for AWD or 4WD. Your drivetrain stays safe.',
    ideal: 'Any vehicle that needs to move without putting miles on the odometer.',
    cta: 'Schedule a Flatbed',
  },
  {
    id: 'emergency-roadside',
    title: 'Emergency Roadside Assistance',
    photo: 'https://images.unsplash.com/photo-1517524285303-d6fc683dddf8?auto=format&fit=crop&w=600&q=80',
    alt: 'Highway road for roadside assistance',
    body: 'Stranded on I-94 between Fargo and Jamestown. Pulled over on 13th Ave with hazards on. Stuck on a county road outside Horace. We dispatch the closest truck with the right equipment.',
    ideal: 'Drivers who need immediate help at the roadside, any hour.',
    cta: 'Call for Roadside Help',
  },
  {
    id: 'jump-starts',
    title: 'Jump Starts',
    photo: 'https://images.unsplash.com/photo-1580014317999-e9f1936787a5?auto=format&fit=crop&w=600&q=80',
    alt: 'Automotive wheel and tire service',
    body: 'Dead battery in a parking lot, a driveway, or the NDSU campus at midnight. We bring a commercial jump pack that handles everything from compact cars to diesel trucks.',
    ideal: 'Dead batteries in cold weather. North Dakota winters kill batteries regularly.',
    cta: 'Request a Jump Start',
  },
  {
    id: 'lockout-service',
    title: 'Lockout Service',
    photo: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=600&q=80',
    alt: 'Automotive tools for lockout service',
    body: 'Keys locked inside. Key broke in the ignition. Remote fob stopped working. Non-destructive entry for most makes and models. If we cannot open it without damage, we tell you before we touch it.',
    ideal: 'Anyone locked out of their vehicle, especially in freezing conditions.',
    cta: 'Unlock My Vehicle',
  },
  {
    id: 'fuel-delivery',
    title: 'Fuel Delivery',
    photo: 'https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=600&q=80',
    alt: 'Vehicle detail close-up',
    body: 'Ran out of gas between exits on I-29 or I-94. We bring enough unleaded or diesel to get you to the nearest station. No mark-up on the fuel itself, just the delivery fee.',
    ideal: 'Drivers who misjudged the distance between stations on the interstate.',
    cta: 'Get Fuel Delivered',
  },
  {
    id: 'winch-out',
    title: 'Winch-Out Recovery',
    photo: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80',
    alt: 'Vehicle in need of winch-out recovery',
    body: 'Slid into a ditch. Stuck in a snowbank. Buried on a gravel field access road after spring melt. We winch vehicles out using the truck-mounted recovery winch without adding body damage.',
    ideal: 'Vehicles stuck off-road, in ditches, or in snow. Common November through April.',
    cta: 'Request a Winch-Out',
  },
  {
    id: 'tire-changes',
    title: 'Tire Changes',
    photo: 'https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?auto=format&fit=crop&w=600&q=80',
    alt: 'Tire and brake service close-up',
    body: 'Flat tire on the shoulder with no spare, or a spare you cannot get to. We mount your spare on-site or tow you to the nearest tire shop if the spare is not available.',
    ideal: 'Flat tires on the road, especially when changing one in traffic is unsafe.',
    cta: 'Get Tire Help',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Towing Services | Saunder Care Towing, Fargo ND</title>
        <meta
          name="description"
          content="Saunder Care Towing services: flatbed towing, emergency roadside, jump starts, lockouts, fuel delivery, winch-outs, and tire changes in Fargo, ND. Call (701) 809-9192."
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
              className="w-full h-full object-cover opacity-15"
              width={1400}
              height={600}
              loading="eager"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Services</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              SEVEN WAYS WE<br />
              GET YOU MOVING.
            </h1>
            <p className="font-body text-concrete text-base sm:text-lg max-w-2xl leading-relaxed">
              Every service dispatched 24/7 from Fargo. Quote on the phone. Invoice matches.
            </p>
          </div>
        </section>

        {/* Service list */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {SERVICES.map((svc, i) => (
                <div
                  key={svc.id}
                  id={svc.id}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                    i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Photo */}
                  <div className="aspect-[4/3] overflow-hidden border border-steel-light">
                    <img
                      src={svc.photo}
                      alt={svc.alt}
                      className="w-full h-full object-cover"
                      width={600}
                      height={450}
                      loading="lazy"
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <h2 className="iron-display text-2xl sm:text-3xl mb-4">{svc.title}</h2>
                    <p className="font-body text-concrete text-sm leading-relaxed mb-4">{svc.body}</p>
                    <p className="font-sans text-xs text-brass uppercase tracking-wider mb-6">
                      Ideal for: {svc.ideal}
                    </p>
                    <a href="tel:+17018099192" className="iron-btn text-xs">
                      <Phone size={14} />
                      {svc.cta}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-brass py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-steel-deep text-2xl font-bold uppercase">
                NEED A TOW RIGHT NOW?
              </h2>
              <p className="font-body text-steel-deep/80 text-sm">
                24/7 dispatch. Average arrival in Fargo: 20 minutes.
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
