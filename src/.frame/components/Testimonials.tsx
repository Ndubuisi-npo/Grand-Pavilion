import React from 'react'

import { TESTIMONIALS } from './data'
import { Reveal } from './Reveal'

export function Testimonials() {
  const [lead, ...others] = TESTIMONIALS
  return (
    <section className="bg-wine-900 py-20 text-ivory-50 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-script text-4xl text-gold-300">In their words</p>
          <blockquote className="mt-6 max-w-5xl font-serif text-3xl leading-[1.2] font-medium sm:text-4xl lg:text-5xl">
            “{lead.quote}”
          </blockquote>
          <p className="mt-8 font-semibold text-gold-300">{lead.name}</p>
          <p className="text-sm text-ivory-200/75">{lead.event}</p>
        </Reveal>

        <div className="mt-16 grid gap-10 border-t border-gold-300/15 pt-10 md:grid-cols-2">
          {others.map((t, n) => (
            <Reveal key={t.name} delay={n * 0.06} className="flex flex-col">
              <blockquote className="font-serif text-2xl leading-snug text-ivory-100">“{t.quote}”</blockquote>
              <div className="mt-auto pt-5">
                <p className="font-semibold text-gold-300">{t.name}</p>
                <p className="text-sm text-ivory-200/75">{t.event}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
