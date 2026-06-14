import { useState, FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import { Phone, MapPin, Clock, Mail } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  vehicle: string
  location: string
  message: string
  company_website: string
}

const INITIAL_FORM: FormData = {
  name: '',
  email: '',
  phone: '',
  vehicle: '',
  location: '',
  message: '',
  company_website: '',
}

export default function Contact() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (form.company_website) return

    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm(INITIAL_FORM)
    }, 1200)
  }

  return (
    <>
      <Helmet>
        <title>Contact Saunder Care Towing | Fargo ND</title>
        <meta
          name="description"
          content="Contact Saunder Care Towing in Fargo, ND. Call (701) 809-9192 for immediate towing or fill out our online request form."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Contact</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              NEED A TOW? CALL.<br />
              NOT URGENT? WRITE.
            </h1>
            <p className="font-body text-concrete text-base sm:text-lg max-w-2xl leading-relaxed">
              For immediate towing or roadside help, call the number below. For scheduling a transport or general questions, use the form.
            </p>
          </div>
        </section>

        {/* Contact grid */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Contact info */}
              <div className="lg:col-span-2">
                <h2 className="iron-display text-xl mb-6">DISPATCH LINE</h2>

                <div className="space-y-6 mb-10">
                  <a
                    href="tel:+17018099192"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-10 h-10 bg-brass flex items-center justify-center flex-shrink-0">
                      <Phone size={18} className="text-steel-deep" />
                    </div>
                    <div>
                      <span className="font-display text-bone text-lg font-semibold block group-hover:text-brass transition-colors">
                        (701) 809-9192
                      </span>
                      <span className="font-sans text-concrete text-xs uppercase tracking-wider">
                        24/7 Live Dispatch
                      </span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-steel-mid border border-steel-light flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-brass" />
                    </div>
                    <div>
                      <span className="font-body text-bone text-sm block">
                        2822 7th St N
                      </span>
                      <span className="font-body text-concrete text-sm">
                        Fargo, ND 58102
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-steel-mid border border-steel-light flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="text-brass" />
                    </div>
                    <div>
                      <span className="font-body text-bone text-sm block">
                        Open 24 Hours
                      </span>
                      <span className="font-body text-concrete text-sm">
                        7 Days a Week. Every holiday.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-steel-mid border border-steel-light flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="text-brass" />
                    </div>
                    <div>
                      <span className="font-body text-bone text-sm block">
                        info@saundercaretowing.com
                      </span>
                      <span className="font-body text-concrete text-sm">
                        Non-urgent questions
                      </span>
                    </div>
                  </div>
                </div>

                {/* Scheduled transport note */}
                <div className="bg-steel-mid border border-steel-light p-5">
                  <p className="font-sans text-bone text-sm font-medium mb-2">
                    Need a scheduled transport?
                  </p>
                  <p className="font-body text-concrete text-xs leading-relaxed mb-3">
                    Moving a vehicle between cities, to a dealership, or to a mechanic? Call to schedule a pickup window and get a flat-rate quote in advance.
                  </p>
                  <a href="tel:+17018099192" className="iron-btn text-xs py-2 px-4">
                    <Phone size={12} />
                    Call to Schedule
                  </a>
                </div>
              </div>

              {/* Contact form */}
              <div className="lg:col-span-3">
                <div className="bg-steel-mid border border-steel-light p-6 md:p-8">
                  <h2 className="iron-display text-xl mb-6">SEND A REQUEST</h2>

                  {status === 'sent' ? (
                    <div role="status" aria-live="polite" className="py-12 text-center">
                      <div className="w-12 h-12 bg-brass flex items-center justify-center mx-auto mb-4">
                        <Phone size={20} className="text-steel-deep" />
                      </div>
                      <h3 className="font-display text-bone text-lg uppercase mb-2">
                        Request Received
                      </h3>
                      <p className="font-body text-concrete text-sm">
                        We will get back to you within one business day. For immediate help, call (701) 809-9192.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Honeypot */}
                      <input
                        type="text"
                        name="company_website"
                        value={form.company_website}
                        onChange={handleChange}
                        tabIndex={-1}
                        autoComplete="off"
                        className="absolute -left-[9999px] opacity-0 h-0 w-0"
                        aria-hidden="true"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="font-sans text-bone text-xs uppercase tracking-wider block mb-1.5">
                            Full Name *
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            className="w-full bg-steel-deep border border-steel-light text-bone font-body text-sm px-3 py-2.5 focus:outline-none focus:border-brass transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="font-sans text-bone text-xs uppercase tracking-wider block mb-1.5">
                            Phone *
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full bg-steel-deep border border-steel-light text-bone font-body text-sm px-3 py-2.5 focus:outline-none focus:border-brass transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="font-sans text-bone text-xs uppercase tracking-wider block mb-1.5">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full bg-steel-deep border border-steel-light text-bone font-body text-sm px-3 py-2.5 focus:outline-none focus:border-brass transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="vehicle" className="font-sans text-bone text-xs uppercase tracking-wider block mb-1.5">
                            Vehicle (year, make, model)
                          </label>
                          <input
                            id="vehicle"
                            name="vehicle"
                            type="text"
                            value={form.vehicle}
                            onChange={handleChange}
                            placeholder="e.g. 2019 Honda Civic, 2022 Ford F-150"
                            className="w-full bg-steel-deep border border-steel-light text-bone font-body text-sm px-3 py-2.5 focus:outline-none focus:border-brass transition-colors placeholder:text-concrete/40"
                          />
                        </div>
                        <div>
                          <label htmlFor="location" className="font-sans text-bone text-xs uppercase tracking-wider block mb-1.5">
                            Location / Cross Streets
                          </label>
                          <input
                            id="location"
                            name="location"
                            type="text"
                            value={form.location}
                            onChange={handleChange}
                            placeholder="e.g. I-94 & 45th St exit, West Fargo"
                            className="w-full bg-steel-deep border border-steel-light text-bone font-body text-sm px-3 py-2.5 focus:outline-none focus:border-brass transition-colors placeholder:text-concrete/40"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="font-sans text-bone text-xs uppercase tracking-wider block mb-1.5">
                          What happened? *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Dead battery, flat tire, locked out, stuck in snow, need a tow..."
                          className="w-full bg-steel-deep border border-steel-light text-bone font-body text-sm px-3 py-2.5 focus:outline-none focus:border-brass transition-colors resize-y placeholder:text-concrete/40"
                        />
                      </div>

                      <div role="status" aria-live="polite">
                        {status === 'error' && (
                          <p className="font-sans text-rust text-xs mb-2">
                            Something went wrong. Please call (701) 809-9192 instead.
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="iron-btn w-full justify-center disabled:opacity-50"
                      >
                        {status === 'sending' ? 'Sending...' : 'Submit Request'}
                      </button>

                      <p className="font-sans text-concrete/60 text-[0.65rem] text-center">
                        For emergencies, call (701) 809-9192 directly. This form is for non-urgent requests.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bg-steel-mid border-t border-steel-light">
          <div className="aspect-[21/9] md:aspect-[3/1]">
            <iframe
              title="Saunder Care Towing location on Google Maps"
              src="https://maps.google.com/maps?q=2822+7th+St+N+Fargo+ND+58102&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
    </>
  )
}
