import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, Play } from 'lucide-react'

import { HERO_SLIDES } from './data'

export function Hero({ onTour }: { onTour: () => void }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % HERO_SLIDES.length), 5500)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="top" className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-wine-950 sm:min-h-[720px] lg:min-h-[800px]">
      <AnimatePresence initial={false}>
        <motion.img
          key={HERO_SLIDES[i].src}
          src={HERO_SLIDES[i].src}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'linear' }}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-wine-950/60" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-36 pb-14 sm:px-8 sm:pb-20 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl"
        >
          <p className="font-script text-4xl text-gold-300 sm:text-5xl">Welcome to the Pavilion</p>
          <h1 className="mt-3 font-serif text-5xl leading-[0.98] font-semibold text-ivory-50 sm:text-7xl lg:text-[5.75rem]">
            Where Unforgettable Moments Happen
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-100/90 sm:text-lg">
            Four halls, one address in Mabushi. Weddings for a thousand, jubilees for the whole family, and conferences that
            run on time, with 24-hour power and parking for 300 cars.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#availability"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-400 px-7 py-4 text-sm font-semibold whitespace-nowrap text-wine-950 transition-[background-color,transform] duration-150 hover:bg-gold-300 active:scale-[0.98]"
            >
              <CalendarCheck className="size-4.5" />
              Check Date Availability
            </a>
            <button
              onClick={onTour}
              className="inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold whitespace-nowrap text-ivory-50 ring-1 ring-ivory-50/50 transition-[background-color,transform] duration-150 hover:bg-ivory-50/10 active:scale-[0.98]"
            >
              <Play className="size-4 fill-current" />
              Take a Virtual Tour
            </button>
          </div>
        </motion.div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-4 border-t border-ivory-50/20 pt-5">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((s, n) => (
              <button
                key={s.src}
                aria-label={`Show slide ${n + 1}`}
                onClick={() => setI(n)}
                className="group py-2"
              >
                <span
                  className={`block h-0.5 rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-lux)] ${
                    n === i ? 'w-12 bg-gold-300' : 'w-6 bg-ivory-50/40 group-hover:bg-ivory-50/70'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 text-xs text-ivory-100/75">{HERO_SLIDES[i].caption}</span>
          </div>
          <p className="text-xs tracking-wide text-ivory-100/75">Plot 1124 Ahmadu Bello Way, Mabushi, Abuja</p>
        </div>
      </div>
    </section>
  )
}
