import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

import { IMG } from './data'

const STOPS = [
  { img: IMG.hall, title: 'Main Hall', line: 'Enter through the bronze doors. Seven chandeliers, 1,000 seated, the stage straight ahead.' },
  { img: IMG.stage, title: 'The Stage', line: '14 metres wide, with a private stair from the bridal suite for the grand entrance.' },
  { img: IMG.banquet, title: 'Banquet Hall', line: 'Through the east corridor: long tables for 400 under painted ceilings.' },
  { img: IMG.garden, title: 'Garden Pavilion', line: 'Out onto the lawn: city views, festoon lights and the marquee base.' },
  { img: IMG.vip, title: 'VIP Lounge', line: 'Up the side stair: velvet, marble and a private bar for 80.' },
]

export function VirtualTour({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (!open) return
    setI(0)
    const t = setInterval(() => setI((n) => (n + 1) % STOPS.length), 4500)
    return () => clearInterval(t)
  }, [open])

  const stop = STOPS[i]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-wine-950/90 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-label="Virtual tour"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-wine-950"
          >
            <div className="relative aspect-[16/10] sm:aspect-video">
              <AnimatePresence initial={false}>
                <motion.img
                  key={stop.img}
                  src={stop.img}
                  alt={stop.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0 size-full object-cover"
                />
              </AnimatePresence>
              <button
                onClick={onClose}
                aria-label="Close tour"
                className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-ivory-50 text-wine-900"
              >
                <X className="size-5" />
              </button>
              <div className="absolute inset-x-0 top-0 z-10 flex gap-1.5 p-4 pr-18">
                {STOPS.map((s, n) => (
                  <span key={s.title} className="h-0.5 flex-1 rounded-full bg-ivory-50/30">
                    <span className={`block h-full rounded-full bg-gold-300 ${n <= i ? 'w-full' : 'w-0'}`} />
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 p-5 sm:p-7">
              <div className="min-w-0">
                <p className="font-script text-2xl text-gold-300">Stop {i + 1} of {STOPS.length}</p>
                <h3 className="font-serif text-2xl font-semibold text-ivory-50 sm:text-3xl">{stop.title}</h3>
                <p className="mt-1 text-sm text-ivory-200/80">{stop.line}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  aria-label="Previous stop"
                  onClick={() => setI((n) => (n - 1 + STOPS.length) % STOPS.length)}
                  className="grid size-11 place-items-center rounded-full text-ivory-50 ring-1 ring-ivory-50/30 hover:bg-ivory-50/10"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  aria-label="Next stop"
                  onClick={() => setI((n) => (n + 1) % STOPS.length)}
                  className="grid size-11 place-items-center rounded-full bg-gold-400 text-wine-950 hover:bg-gold-300"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
