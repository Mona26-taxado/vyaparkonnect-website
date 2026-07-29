import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/config/site.config'
import { PageBreadcrumb } from '@/components/ui/PageBlocks'

type Props = {
  title: string
  subtitle?: string
  eyebrow?: string
  breadcrumb?: string
  image?: {
    src: string
    alt: string
  }
}

export function PageHero({ title, subtitle, eyebrow, breadcrumb, image }: Props) {
  return (
    <section className="relative overflow-x-clip mesh-bg border-b border-[var(--border)] pt-20 pb-10 sm:pt-28 sm:pb-14 md:pt-32 md:pb-20">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50" />
      <div className="container-max relative grid items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div className="min-w-0">
          {breadcrumb && <PageBreadcrumb current={breadcrumb} />}
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-2 text-xs font-semibold tracking-widest text-brand uppercase sm:mb-3 sm:text-sm"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-2xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-3 max-w-xl text-sm text-[var(--fg-muted)] sm:mt-4 sm:text-base md:text-lg"
            >
              {subtitle}
            </motion.p>
          )}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <Button href={siteConfig.urls.demo} size="lg" className="w-full min-h-12 sm:w-auto">
              Book Demo <ArrowRight size={18} />
            </Button>
            <Link
              to="/contact"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-7 py-3.5 font-heading text-base font-semibold transition hover:border-brand/40 sm:w-auto"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>

        {image && (
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <img
              src={image.src}
              alt={image.alt}
              width={1536}
              height={1024}
              decoding="async"
              className="relative z-10 block h-auto w-full object-contain object-center"
            />
          </motion.div>
        )}
      </div>
    </section>
  )
}
