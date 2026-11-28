import React from 'react'
import { motion } from 'framer-motion'

/** Fades and lifts content in once it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 18,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.3, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  script,
  title,
  intro,
  light = false,
  align = 'left',
}: {
  script: string
  title: string
  intro?: string
  light?: boolean
  align?: 'left' | 'center'
}) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`font-script text-3xl leading-none sm:text-4xl ${light ? 'text-gold-300' : 'text-gold-600'}`}>{script}</p>
      <h2
        className={`mt-2 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl ${
          light ? 'text-ivory-50' : 'text-wine-900'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-ivory-200/85' : 'text-ink-soft'}`}>{intro}</p>
      )}
    </Reveal>
  )
}
