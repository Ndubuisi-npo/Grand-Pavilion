import React from 'react'

const COLS = [
  { title: 'Halls', links: [
    { label: 'Main Hall', href: '#halls' },
    { label: 'Banquet Hall', href: '#halls' },
    { label: 'Garden Pavilion', href: '#halls' },
    { label: 'VIP Lounge', href: '#halls' },
  ] },
  { title: 'Events', links: [
    { label: 'Weddings', href: '#events' },
    { label: 'Traditional engagements', href: '#events' },
    { label: 'Birthdays & jubilees', href: '#events' },
    { label: 'Corporate & conferences', href: '#events' },
  ] },
  { title: 'Plan', links: [
    { label: 'Packages', href: '#packages' },
    { label: 'Check availability', href: '#availability' },
    { label: 'Preferred vendors', href: '#vendors' },
    { label: 'Virtual tour', onClick: true },
  ] },
]

export function Footer({ onTour }: { onTour: () => void }) {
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
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-semibold text-gold-300">{c.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/80">
                  {c.links.map((link) => (
                    <li key={link.label}>
                      {link.onClick ? (
                        <button type="button" onClick={onTour} className="hover:text-ivory-50">{link.label}</button>
                      ) : (
                        <a href={link.href} className="hover:text-ivory-50">{link.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-ivory-50/10 pt-6 text-xs text-ivory-200/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} The Grand Pavilion Event Centre Ltd. RC 1184472.</p>
          <p>Plot 1124 Ahmadu Bello Way, Mabushi, Abuja</p>
        </div>
      </div>
    </footer>
  )
}
