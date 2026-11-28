import React from 'react'
import { Car, ChefHat, Gem, Snowflake, Speaker, Zap } from 'lucide-react'

import { Reveal, SectionHeading } from './Reveal'

const AMENITIES = [
  { icon: Car, figure: '300', unit: 'cars', title: 'Secured parking', line: 'Gated, lit and patrolled, with valet for Platinum events.' },
  { icon: Zap, figure: '24/7', unit: 'power', title: 'Two 500 kVA generators', line: 'Automatic changeover in under 4 seconds when the grid drops.' },
  { icon: Gem, figure: '2', unit: 'suites', title: 'Bridal & groom suites', line: 'Make-up lighting, en-suite bathrooms and a private stair to the stage.' },
  { icon: Snowflake, figure: '18°', unit: 'all day', title: 'Full air-conditioning', line: 'Central cooling in every hall, holding steady even in March.' },
  { icon: Speaker, figure: '40k', unit: 'watts', title: 'Sound & lighting', line: 'Line-array sound, moving heads and a resident technician.' },
  { icon: ChefHat, figure: '3', unit: 'kitchens', title: 'Caterers’ kitchens', line: 'Gas burners, cold rooms and a service lift for your own caterer.' },
]

export function Amenities() {
  return (
    <section className="bg-ivory-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          script="Amenities"
          title="The things guests never notice, because they work"
        />
        <div className="mt-12 grid border-t border-wine-900/15 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((a, n) => (
            <Reveal
              key={a.title}
              delay={n * 0.04}
              className="border-b border-wine-900/15 py-8 sm:px-6 sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r"
            >
              <div className="flex items-center gap-3">
                <a.icon className="size-5 text-gold-600" strokeWidth={1.75} />
                <h3 className="text-sm font-semibold text-ink">{a.title}</h3>
              </div>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-serif text-6xl leading-none font-semibold text-wine-800">{a.figure}</span>
                <span className="font-script text-2xl text-gold-600">{a.unit}</span>
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">{a.line}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
