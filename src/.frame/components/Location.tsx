import React from 'react'
import { Clock, MapPin, Navigation, Phone } from 'lucide-react'

import { Reveal, SectionHeading } from './Reveal'

export function Location({ number }: { number: string }) {
  const telNumber = number.replace(/[^\d+]/g, '')
  return (
    <section id="location" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading script="Find us" title="Five minutes from the Three Arms Zone" />
          <Reveal delay={0.05}>
            <dl className="mt-10 space-y-6 text-sm">
              <Row icon={MapPin} label="Address">
                Plot 1124 Ahmadu Bello Way, beside Mabushi Ultra-Modern Market, Mabushi, Abuja FCT
              </Row>
              <Row icon={Clock} label="Viewings">
                Monday to Saturday, 9am – 6pm. Sundays after 2pm by appointment.
              </Row>
              <Row icon={Phone} label="Events office">
                <a href={`tel:${telNumber}`} className="hover:text-wine-700">{number}</a> ·{' '}
                <a href="mailto:events@grandpavilion.ng" className="hover:text-wine-700">events@grandpavilion.ng</a>
              </Row>
            </dl>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Mabushi+Abuja"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-wine-800 px-6 py-3.5 text-sm font-semibold text-ivory-50 transition-colors duration-150 hover:bg-wine-700"
            >
              <Navigation className="size-4" />
              Get directions
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.08} className="min-h-[360px] overflow-hidden rounded-2xl bg-ivory-200 lg:col-span-7">
          <iframe
            title="Map to The Grand Pavilion, Mabushi, Abuja"
            src="https://www.openstreetmap.org/export/embed.html?bbox=7.430%2C9.060%2C7.470%2C9.090&layer=mapnik&marker=9.0755%2C7.4505"
            className="size-full min-h-[360px] border-0 lg:min-h-[460px]"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}

function Row({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-0.5 size-5 shrink-0 text-gold-600" strokeWidth={1.75} />
      <div>
        <dt className="font-semibold text-ink">{label}</dt>
        <dd className="mt-1 leading-relaxed text-ink-soft">{children}</dd>
      </div>
    </div>
  )
}
