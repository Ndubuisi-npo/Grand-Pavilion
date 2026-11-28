import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isBefore,
  isSameDay,
  startOfDay,
  startOfMonth,
} from 'date-fns'

import { Reveal, SectionHeading } from './Reveal'

type Props = {
  initialState: string
  selectedDate: string | null
  onSelectDate: (d: string) => void
  onSubmit?: () => void
}

export function Availability({ initialState, selectedDate, onSelectDate, onSubmit }: Props) {
  const today = startOfDay(new Date())
  const [month, setMonth] = useState(startOfMonth(today))
  const [submitted, setSubmitted] = useState(initialState === 'submitted')
  const [eventType, setEventType] = useState('Wedding reception')
  const [guests, setGuests] = useState('450')

  useEffect(() => setSubmitted(initialState === 'submitted'), [initialState])

  const days = useMemo(() => eachDayOfInterval({ start: month, end: endOfMonth(month) }), [month])
  const leading = (getDay(month) + 6) % 7
  const selected = selectedDate ? new Date(selectedDate) : null
  const selStatus = selected ? statusFor(selected, today) : null

  return (
    <section id="availability" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading
        script="Check your date"
        title="Is your day still free?"
        intro="Saturdays from November to January book up to a year ahead. Pick a date to see what's open, then send us your details. We reply on WhatsApp within two hours, 8am to 8pm."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Calendar */}
        <Reveal className="rounded-2xl bg-ivory-100 p-5 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-3xl font-semibold text-wine-900">{format(month, 'MMMM yyyy')}</h3>
            <div className="flex gap-2">
              <button
                aria-label="Previous month"
                disabled={!isBefore(startOfMonth(today), month)}
                onClick={() => setMonth((m) => addMonths(m, -1))}
                className="grid size-10 place-items-center rounded-full text-wine-900 ring-1 ring-wine-900/20 transition-colors duration-150 hover:bg-ivory-50 disabled:opacity-30"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                aria-label="Next month"
                onClick={() => setMonth((m) => addMonths(m, 1))}
                className="grid size-10 place-items-center rounded-full text-wine-900 ring-1 ring-wine-900/20 transition-colors duration-150 hover:bg-ivory-50"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-7 gap-1 text-center text-xs font-medium text-ink-soft sm:gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div key={d} className="py-1">{d}</div>
            ))}
            {Array.from({ length: leading }).map((_, i) => (
              <div key={'e' + i} />
            ))}
            {days.map((d) => {
              const s = statusFor(d, today)
              const isSel = selected && isSameDay(d, selected)
              const disabled = s === 'past' || s === 'booked'
              return (
                <button
                  key={d.toISOString()}
                  disabled={disabled}
                  onClick={() => {
                    onSelectDate(d.toISOString())
                    setSubmitted(false)
                  }}
                  className={`relative flex aspect-square flex-col items-center justify-center rounded-lg text-sm transition-[background-color,color] duration-150 sm:text-base ${
                    isSel
                      ? 'bg-wine-800 font-semibold text-ivory-50'
                      : s === 'booked'
                        ? 'cursor-not-allowed bg-wine-900/8 text-wine-900/35 line-through'
                        : s === 'past'
                          ? 'cursor-not-allowed text-ink/25'
                          : 'bg-ivory-50 text-ink hover:bg-gold-300/40'
                  }`}
                >
                  {format(d, 'd')}
                  {s === 'limited' && !isSel && <span className="absolute bottom-1.5 size-1.5 rounded-full bg-gold-500" />}
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-soft">
            <Legend swatch="bg-ivory-50 ring-1 ring-wine-900/15" label="Available" />
            <Legend swatch="bg-gold-500 rounded-full size-2" label="Some halls taken" />
            <Legend swatch="bg-wine-900/10" label="Fully booked" />
          </div>
        </Reveal>

        {/* Enquiry form */}
        <Reveal delay={0.06} className="rounded-2xl bg-wine-900 p-6 text-ivory-50 sm:p-8 lg:col-span-5">
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="flex h-full flex-col justify-center py-8"
              >
                <CheckCircle2 className="size-10 text-gold-300" strokeWidth={1.5} />
                <p className="mt-5 font-script text-3xl text-gold-300">Thank you</p>
                <h3 className="font-serif text-3xl font-semibold">We're holding your date</h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory-200/85">
                  {selected ? format(selected, 'EEEE d MMMM yyyy') : 'Your date'} is on a free 72-hour hold for your {eventType.toLowerCase()} ({guests} guests).
                  Adaeze from our events team will WhatsApp you shortly to arrange a viewing.
                </p>
                <p className="mt-6 text-xs text-ivory-200/70">Reference GP-{selected ? format(selected, 'ddMMyy') : '000000'}-{guests}</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 self-start text-sm font-semibold text-gold-300 underline underline-offset-4"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                  onSubmit?.()
                }}
                className="flex flex-col gap-4"
              >
                <div>
                  <p className="text-xs text-ivory-200/75">Your date</p>
                  <p className="font-serif text-3xl font-semibold text-gold-300">
                    {selected ? format(selected, 'EEE d MMM yyyy') : 'Pick a date on the calendar'}
                  </p>
                  {selStatus === 'limited' && (
                    <p className="mt-1 text-xs text-ivory-200/85">Main Hall is taken that day. Banquet Hall, Garden and VIP Lounge are free.</p>
                  )}
                  {selStatus === 'open' && <p className="mt-1 text-xs text-ivory-200/85">All four halls are free that day.</p>}
                </div>

                <Field label="Full name">
                  <input required defaultValue="Ngozi Eze" className={inputCls} />
                </Field>
                <Field label="Phone (WhatsApp)">
                  <input required type="tel" defaultValue="0803 456 7890" className={inputCls} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Event type">
                    <select value={eventType} onChange={(e) => setEventType(e.target.value)} className={inputCls}>
                      {EVENT_TYPES.map((t) => (
                        <option key={t} className="text-ink">{t}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Guest count">
                    <input
                      required
                      type="number"
                      min={10}
                      max={1600}
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <button
                  type="submit"
                  disabled={!selected}
                  className="mt-2 rounded-full bg-gold-400 py-3.5 text-sm font-semibold text-wine-950 transition-[background-color,transform] duration-150 hover:bg-gold-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-ivory-50/20 disabled:text-ivory-50/60"
                >
                  {selected ? 'Hold this date for 72 hours' : 'Choose a date first'}
                </button>
                <p className="text-center text-xs text-ivory-200/70">Free hold. No payment until you've seen the hall.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs text-ivory-200/80">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  )
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`inline-block size-3.5 rounded ${swatch}`} />
      {label}
    </span>
  )
}

const inputCls =
  'w-full rounded-lg border border-ivory-50/20 bg-wine-950/50 px-3.5 py-3 text-sm text-ivory-50 outline-none transition-[border-color] duration-150 placeholder:text-ivory-50/40 focus:border-gold-300'

const EVENT_TYPES = [
  'Wedding reception',
  'Traditional engagement',
  'Birthday / jubilee',
  'Thanksgiving',
  'Burial reception',
  'Conference',
  'End-of-year party',
  'Concert / show',
]

/** Mock bookings: most Saturdays are taken, some Fridays and Sundays partly. */
function statusFor(d: Date, today: Date): 'past' | 'booked' | 'limited' | 'open' {
  if (isBefore(d, today)) return 'past'
  const dow = getDay(d)
  const n = d.getDate() + d.getMonth() * 3
  if (dow === 6) return n % 4 === 0 ? 'limited' : 'booked'
  if (dow === 5 || dow === 0) return n % 3 === 0 ? 'booked' : 'limited'
  return n % 7 === 0 ? 'limited' : 'open'
}
