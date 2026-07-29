import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site.config'
import { Button } from '@/components/ui/Button'

export function Hero() {
  const { hero, trustBadges, heroImage } = siteConfig

  return (
    <section id="top" className="relative overflow-x-clip mesh-bg pt-20 pb-10 sm:pt-28 sm:pb-14 md:pt-32 md:pb-20">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-50" />

      <div className="container-max relative grid items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div className="min-w-0">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-display text-[1.75rem] leading-[1.2] font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.6rem]"
          >
            {hero.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:mt-5 sm:text-base md:text-lg"
          >
            {hero.subheading}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Button size="lg" href={siteConfig.urls.demo} className="min-h-12 w-full sm:w-auto">
              {hero.primaryCta}
              <ArrowRight size={18} />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              href="/contact"
              className="min-h-12 w-full sm:w-auto"
            >
              {hero.secondaryCta}
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <Link
              to="/platform"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] transition hover:text-brand"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)]">
                <Play size={12} className="ml-0.5" />
              </span>
              {hero.tertiaryLink}
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/60 px-2.5 py-1 text-[11px] font-medium text-[var(--fg-muted)] sm:px-3 sm:text-xs"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-brand/10 blur-3xl" />
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            width={1024}
            height={635}
            decoding="async"
            fetchPriority="high"
            className="relative z-10 block h-auto w-full object-contain object-center drop-shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
