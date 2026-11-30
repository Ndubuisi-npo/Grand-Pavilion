import React, { useState } from 'react'
import { MotionConfig } from 'framer-motion'

import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Halls } from './components/Halls'
import { Events } from './components/Events'
import { Packages } from './components/Packages'
import { Amenities } from './components/Amenities'
import { Availability } from './components/Availability'
import { Gallery } from './components/Gallery'
import { Vendors } from './components/Vendors'
import { Testimonials } from './components/Testimonials'
import { Location } from './components/Location'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import { VirtualTour } from './components/VirtualTour'

type Props = Partial<typeof args> & { onEnquire?: () => void }

export default function Home(props: Props) {
  const { enquiryState, galleryFilter, showWhatsApp, whatsappNumber } = { ...args, ...props }
  const [tourOpen, setTourOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-full w-full overflow-x-clip bg-ivory-50 font-sans text-ink">
        <Nav />
        <main>
          <Hero onTour={() => setTourOpen(true)} />
          <Halls />
          <Events />
          <Packages />
          <Amenities />
          <Availability
            initialState={enquiryState}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            onSubmit={props.onEnquire}
          />
          <Gallery initialFilter={galleryFilter} onTour={() => setTourOpen(true)} />
          <Vendors number={whatsappNumber} />
          <Testimonials />
          <Location number={whatsappNumber} />
        </main>
        <Footer onTour={() => setTourOpen(true)} />
        {showWhatsApp && <WhatsAppButton number={whatsappNumber} />}
        <VirtualTour open={tourOpen} onClose={() => setTourOpen(false)} />
      </div>
    </MotionConfig>
  )
}

export const args = {
  enquiryState: 'default',
  galleryFilter: 'All',
  showWhatsApp: true,
  whatsappNumber: '+234 800 000 0000',
}

export const argTypes = {
  enquiryState: { control: 'radio', options: ['default', 'submitted'] },
  galleryFilter: { control: 'select', options: ['All', 'Weddings', 'Corporate', 'Birthdays'] },
  showWhatsApp: { control: 'boolean' },
  whatsappNumber: { control: 'text' },
}
