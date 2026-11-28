import React from 'react'
import { Check, Minus } from 'lucide-react'

import { PACKAGES, PACKAGE_ITEMS } from './data'
import { Reveal, SectionHeading } from './Reveal'

export function Packages() {
  return (
    <section id="packages" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading
        align="center"
        script="Packages & pricing"
        title="Clear prices, no surprises on the day"
        intro="Every package includes diesel for the generator, cleaning and VAT. Catering and drinks are arranged with your own or our preferred vendors."
      />

      <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
        {PACKAGES.map((p, n) => {
          const featured = p.name === 'Gold'
          return (
            <Reveal key={p.name} delay={n * 0.06} className="h-full">
              <article
                className={`flex h-full flex-col rounded-2xl p-7 sm:p-8 ${
                  featured ? 'bg-wine-800 text-ivory-50 lg:-my-4 lg:py-12' : 'bg-ivory-100 text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`font-serif text-3xl font-semibold ${featured ? 'text-gold-300' : 'text-wine-900'}`}>{p.name}</h3>
                  {featured && (
                    <span className="rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold whitespace-nowrap text-wine-950">Most booked</span>
                  )}
                </div>
                <p className={`mt-2 min-h-[2.75rem] text-sm leading-snug ${featured ? 'text-ivory-200/85' : 'text-ink-soft'}`}>{p.note}</p>

                <p className="mt-6 font-serif text-5xl leading-none font-semibold">{p.price}</p>
                <p className={`mt-2 text-sm ${featured ? 'text-ivory-200/85' : 'text-ink-soft'}`}>
                  per event day · {p.guests}
                </p>
                <p className={`mt-1 text-sm font-medium ${featured ? 'text-gold-300' : 'text-wine-700'}`}>{p.hall}</p>

                <ul className={`mt-7 space-y-2.5 border-t pt-6 text-sm ${featured ? 'border-ivory-50/15' : 'border-ivory-200'}`}>
                  {PACKAGE_ITEMS.map((item, i) => {
                    const on = i < p.included
                    return (
                      <li key={item} className={`flex items-start gap-2.5 ${on ? '' : featured ? 'text-ivory-50/40' : 'text-ink/35'}`}>
                        {on ? (
                          <Check className={`mt-0.5 size-4 shrink-0 ${featured ? 'text-gold-300' : 'text-gold-600'}`} />
                        ) : (
                          <Minus className="mt-0.5 size-4 shrink-0" />
                        )}
                        {item}
                      </li>
                    )
                  })}
                </ul>
                <p className={`mt-5 text-xs leading-relaxed ${featured ? 'text-ivory-200/75' : 'text-ink-soft'}`}>{p.extras.join(' · ')}</p>

                <div className="mt-auto pt-7">
                <a
                  href="#availability"
                  className={`flex justify-center rounded-full py-3.5 text-sm font-semibold transition-colors duration-150 ${
                    featured
                      ? 'bg-gold-400 text-wine-950 hover:bg-gold-300'
                      : 'bg-ivory-50 text-wine-900 ring-1 ring-wine-900/20 hover:bg-white'
                  }`}
                >
                  Enquire about {p.name}
                </a>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
      <p className="mt-10 text-center text-sm text-ink-soft">
        Need two days, or a burial reception on a weekday? Weekday rates start at ₦950,000.{' '}
        <a href="#availability" className="font-semibold text-wine-700 underline underline-offset-4">Ask for a custom quote</a>
      </p>
    </section>
  )
}
