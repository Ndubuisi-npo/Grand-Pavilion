import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { EVENTS } from './data'
import { Reveal, SectionHeading } from './Reveal'

export function Events() {
  const [active, setActive] = useState(0)

  return (
    <section id="events" className="bg-wine-900 py-20 text-ivory-50 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          script="Events we host"
          title="Every milestone, from the introduction to the jubilee"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <ul className="lg:col-span-6">
            {EVENTS.map((e, n) => (
              <li key={e.name} className="border-b border-gold-300/15 first:border-t">
                <Reveal delay={n * 0.04}>
                  <button
                    onMouseEnter={() => setActive(n)}
                    onFocus={() => setActive(n)}
                    onClick={() => setActive(n)}
                    className="group flex w-full items-baseline gap-5 py-5 text-left"
                  >
                    <span
                      className={`font-serif text-3xl font-semibold transition-colors duration-150 sm:text-4xl ${
                        active === n ? 'text-gold-300' : 'text-ivory-50/80 group-hover:text-ivory-50'
                      }`}
                    >
                      {e.name}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {active === n && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-md pb-5 text-sm leading-relaxed text-ivory-200/80 sm:text-base">{e.line}</p>
                        <img src={e.img} alt={e.name} className="mb-6 aspect-[16/10] w-full rounded-xl object-cover object-top lg:hidden" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="relative hidden overflow-hidden rounded-2xl lg:col-span-6 lg:block">
            <AnimatePresence initial={false}>
              <motion.img
                key={EVENTS[active].img + active}
                src={EVENTS[active].img}
                alt={EVENTS[active].name}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 size-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
