import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play } from 'lucide-react'

import { GALLERY, IMG } from './data'
import { Reveal, SectionHeading } from './Reveal'

const FILTERS = ['All', 'Weddings', 'Corporate', 'Birthdays'] as const

export function Gallery({ initialFilter, onTour }: { initialFilter: string; onTour: () => void }) {
  const [filter, setFilter] = useState(initialFilter)
  useEffect(() => setFilter(initialFilter), [initialFilter])
  const items = GALLERY.filter((g) => filter === 'All' || g.cat === filter)

  return (
    <section id="gallery" className="bg-ivory-100 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading script="Gallery" title="Real events, real families" />
          <div role="tablist" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  filter === f ? 'bg-wine-800 text-ivory-50' : 'bg-ivory-50 text-wine-900 ring-1 ring-wine-900/15 hover:bg-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Video tour */}
        <Reveal className="mt-12">
          <button onClick={onTour} className="group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl sm:aspect-[21/9]">
            <img src={IMG.stage} alt="Virtual tour of the Grand Pavilion" className="absolute inset-0 size-full object-cover transition-transform duration-300 ease-[var(--ease-lux)] group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-wine-950/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
              <span className="grid size-18 place-items-center rounded-full bg-gold-400 text-wine-950 transition-transform duration-150 group-hover:scale-105 sm:size-20">
                <Play className="ml-1 size-7 fill-current" />
              </span>
              <span className="font-serif text-2xl font-semibold text-ivory-50 sm:text-4xl">Walk through the Pavilion</span>
              <span className="text-sm text-ivory-100/85">4 halls · 3 minutes</span>
            </div>
          </button>
        </Reveal>

        {/* Masonry */}
        <motion.div layout className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {items.map((g) => (
              <motion.figure
                layout
                key={g.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="group relative mb-5 break-inside-avoid overflow-hidden rounded-xl"
              >
                <img
                  src={g.src}
                  alt={g.title}
                  loading="lazy"
                  className={`w-full object-cover object-top ${g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-wine-950/80 px-4 py-3 text-sm text-ivory-50">
                  <span className="font-script text-lg text-gold-300">{g.cat}</span>
                  <span className="block font-medium">{g.title}</span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
