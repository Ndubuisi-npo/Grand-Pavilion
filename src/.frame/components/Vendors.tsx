import React, { useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'

import { VENDORS } from './data'
import { Reveal, SectionHeading } from './Reveal'

type Tab = keyof typeof VENDORS

export function Vendors({ number }: { number: string }) {
  const tabs = Object.keys(VENDORS) as Tab[]
  const [tab, setTab] = useState<Tab>('Caterers')
  const whatsappNumber = number.replace(/\D/g, '')
  const telNumber = number.replace(/[^\d+]/g, '')
  const message = encodeURIComponent('Hello Grand Pavilion, I would like to contact one of your preferred vendors.')

  return (
    <section id="vendors" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            script="Preferred vendors"
            title="People we trust in our kitchens and on our stage"
            intro="You're free to bring your own. These are the vendors who know our loading bays, power points and timings, and who have never left a client stranded."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  tab === t ? 'bg-wine-800 text-ivory-50' : 'text-wine-900 ring-1 ring-wine-900/20 hover:bg-ivory-100'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <ul className="border-t border-ivory-200 lg:col-span-7 lg:mt-24">
          {VENDORS[tab].map((v, n) => (
            <li key={v.name} className="border-b border-ivory-200">
              <Reveal delay={n * 0.04} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl font-semibold text-wine-900">{v.name}</h3>
                  <p className="mt-0.5 text-sm text-ink-soft">{v.note}</p>
                </div>
                <div className="flex items-center gap-5 text-sm">
                  <span className="hidden text-xs text-ink-soft sm:inline">{v.since}</span>
                  <a
                    href={`tel:${telNumber}`}
                    className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap text-wine-700 hover:text-wine-900"
                  >
                    <Phone className="size-3.5" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${message}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap text-wine-700 hover:text-wine-900"
                  >
                    <MessageCircle className="size-3.5" />
                    Chat
                  </a>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
