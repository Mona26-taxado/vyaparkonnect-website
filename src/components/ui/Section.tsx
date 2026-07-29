import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function FadeIn({ children, className = '', delay = 0, y = 28 }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  light?: boolean
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl px-1 text-center sm:mb-14">
      {eyebrow && (
        <p
          className={`mb-2 text-xs font-semibold tracking-widest uppercase sm:mb-3 sm:text-sm ${
            light ? 'text-brand-light' : 'text-brand'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl md:text-4xl lg:text-5xl ${
          light ? 'text-white' : ''
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg ${
            light ? 'text-slate-300' : 'text-[var(--fg-muted)]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
