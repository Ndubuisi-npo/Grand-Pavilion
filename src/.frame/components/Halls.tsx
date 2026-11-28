import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Users, X } from 'lucide-react'

import { HALLS, type Hall } from './data'
import { Reveal, SectionHeading } from './Reveal'

export function Halls() {
  const [active, setActive] = useState<Hall | null>(null)
  const [main, ...rest] = HALLS

  return (
    <section id="halls" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          script="Our halls"
          title="A room for every size of joy"
          intro="From an 80-guest lounge to a ballroom for a thousand. Every hall has its own entrance, generator line and kitchen access, so two events never cross paths."
        />
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <HallCard hall={main} large onOpen={() => setActive(main)} />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1">
          {rest.map((h, n) => (
            <Reveal key={h.id} delay={0.05 * (n + 1)}>
              <HallCard hall={h} onOpen={() => setActive(h)} />
            </Reveal>
          ))}
        </div>
      </div>

      <HallDetails hall={active} onClose={() => setActive(null)} />
    </section>
  )
}

function HallCard({ hall, large, onOpen }: { hall: Hall; large?: boolean; onOpen: () => void }) {
  if (large) {
    return (
      <button onClick={onOpen} className="group relative block h-full min-h-[420px] w-full overflow-hidden rounded-2xl text-left lg:min-h-[640px]">
        <img src={hall.img} alt={hall.name} className="absolute inset-0 size-full object-cover transition-transform duration-300 ease-[var(--ease-lux)] group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-wine-950/35" />
        <div className="absolute inset-x-0 bottom-0 bg-wine-950/85 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="font-script text-2xl text-gold-300">Signature</p>
              <h3 className="font-serif text-4xl font-semibold text-ivory-50 sm:text-5xl">{hall.name}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory-100/80">{hall.blurb}</p>
            </div>
            <div className="text-right">
              <p className="font-serif text-5xl leading-none font-semibold text-gold-300 sm:text-6xl">1,000</p>
              <p className="mt-1 text-xs tracking-wide text-ivory-100/75">guests seated</p>
            </div>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">
            View details <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    )
  }
  return (
    <button onClick={onOpen} className="group flex h-full w-full flex-col overflow-hidden rounded-2xl bg-ivory-100 text-left lg:flex-row">
      <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:w-[46%] lg:shrink-0">
        <img src={hall.img} alt={hall.name} className="absolute inset-0 size-full object-cover transition-transform duration-300 ease-[var(--ease-lux)] group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-2xl font-semibold text-wine-900">{hall.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
          <Users className="size-4 text-gold-600" />
          <span className="font-semibold text-ink">{hall.capacity.toLocaleString()}</span> guests
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-wine-700">
          View details <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  )
}

function HallDetails({ hall, onClose }: { hall: Hall | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {hall && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end bg-wine-950/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-lg overflow-y-auto bg-ivory-50"
          >
            <div className="relative aspect-[16/10]">
              <img src={hall.img} alt={hall.name} className="size-full object-cover" />
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-ivory-50 text-wine-900"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="p-7 sm:p-9">
              <h3 className="font-serif text-4xl font-semibold text-wine-900">{hall.name}</h3>
              <p className="mt-1 text-sm text-ink-soft">{hall.size}</p>
              <p className="mt-5 leading-relaxed text-ink">{hall.blurb}</p>

              <h4 className="mt-8 font-serif text-xl font-semibold text-wine-900">Capacity by layout</h4>
              <dl className="mt-3 divide-y divide-ivory-200 border-y border-ivory-200">
                {hall.layouts.map((l) => (
                  <div key={l.label} className="flex justify-between py-3 text-sm">
                    <dt className="text-ink-soft">{l.label}</dt>
                    <dd className="font-semibold text-ink">{l.guests} guests</dd>
                  </div>
                ))}
              </dl>

              <h4 className="mt-8 font-serif text-xl font-semibold text-wine-900">Best for</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{hall.bestFor}</p>

              <a
                href="#availability"
                onClick={onClose}
                className="mt-9 flex justify-center rounded-full bg-wine-800 py-3.5 text-sm font-semibold text-ivory-50 transition-colors duration-150 hover:bg-wine-700"
              >
                Check availability for {hall.name}
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
