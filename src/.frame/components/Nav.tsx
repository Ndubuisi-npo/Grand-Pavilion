import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'Halls', href: '#halls' },
  { label: 'Events', href: '#events' },
  { label: 'Packages', href: '#packages' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Vendors', href: '#vendors' },
  { label: 'Contact', href: '#location' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-200 ease-[var(--ease-lux)] ${
        scrolled ? 'bg-wine-950/95 shadow-[0_1px_0_rgba(236,213,147,0.15)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <a href="#top" className="flex shrink-0 flex-col leading-none">
          <span className="font-serif text-xl font-semibold tracking-wide whitespace-nowrap text-ivory-50 sm:text-2xl">
            The Grand Pavilion
          </span>
          <span className="-mt-0.5 font-script text-lg text-gold-300">Event Centre · Abuja</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium whitespace-nowrap text-ivory-100/85 transition-colors duration-150 hover:text-gold-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#availability"
            className="hidden rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-wine-950 transition-colors duration-150 hover:bg-gold-300 sm:inline-flex"
          >
            Book a viewing
          </a>
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full text-ivory-50 ring-1 ring-ivory-50/30 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-gold-300/15 bg-wine-950 px-5 pb-6 lg:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-ivory-50/10 py-3.5 font-serif text-2xl text-ivory-50"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#availability"
              onClick={() => setOpen(false)}
              className="mt-5 flex justify-center rounded-full bg-gold-400 py-3 text-sm font-semibold text-wine-950"
            >
              Check date availability
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
