import React from 'react'
import { Facebook, Instagram, Youtube } from 'lucide-react'

const COLS = [
  { title: 'Halls', links: ['Main Hall', 'Banquet Hall', 'Garden Pavilion', 'VIP Lounge'] },
  { title: 'Events', links: ['Weddings', 'Traditional engagements', 'Birthdays & jubilees', 'Corporate & conferences'] },
  { title: 'Plan', links: ['Packages', 'Check availability', 'Preferred vendors', 'Virtual tour'] },
]

export function Footer() {
  return (
    <footer className="bg-wine-950 text-ivory-100">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-serif text-3xl font-semibold text-ivory-50">The Grand Pavilion</p>
            <p className="font-script text-2xl text-gold-300">Event Centre · Abuja</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory-200/75">
              Hosting Abuja's weddings, jubilees and summits since 2014. Over 3,200 events and counting.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Youtube].map((I, n) => (
                <a key={n} href="#top" aria-label="Social link" className="grid size-10 place-items-center rounded-full ring-1 ring-ivory-50/20 transition-colors duration-150 hover:bg-ivory-50/10">
                  <I className="size-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold text-gold-300">{c.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/80">
                  {c.links.map((l) => (
                    <li key={l}><a href="#top" className="hover:text-ivory-50">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-ivory-50/10 pt-6 text-xs text-ivory-200/60 sm:flex-row sm:justify-between">
          <p>© 2025 The Grand Pavilion Event Centre Ltd. RC 1184472.</p>
          <p>Plot 1124 Ahmadu Bello Way, Mabushi, Abuja</p>
        </div>
      </div>
    </footer>
  )
}
