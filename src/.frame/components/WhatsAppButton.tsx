import React from 'react'
import { motion } from 'framer-motion'

export function WhatsAppButton({ number }: { number: string }) {
  const text = encodeURIComponent('Hello Grand Pavilion, I would like to check a date for my event.')
  const whatsappNumber = number.replace(/\D/g, '')
  return (
    <motion.a
      href={`https://wa.me/${whatsappNumber}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.96, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full bg-whatsapp py-3 pr-5 pl-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform duration-150 hover:-translate-y-0.5 sm:right-8 sm:bottom-8"
    >
      <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36A9.43 9.43 0 1 1 12.05 21.5zm8.02-17.45A11.3 11.3 0 0 0 12.05.72C5.8.72.72 5.8.72 12.04c0 2 .52 3.95 1.52 5.66L.62 23.28l5.7-1.5a11.3 11.3 0 0 0 5.72 1.46h.01c6.25 0 11.33-5.08 11.33-11.32 0-3.03-1.18-5.87-3.31-8z" />
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </motion.a>
  )
}
