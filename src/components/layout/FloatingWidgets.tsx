import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, MessageCircle, X } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { whatsappLink } from '@/lib/brand'
import { Button } from '@/components/ui/Button'

export function FloatingCTAs() {
  const [showSticky, setShowSticky] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Desktop sticky Book Demo */}
      <AnimatePresence>
        {showSticky && (
          <motion.a
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            href={siteConfig.urls.demo}
            className="fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 rounded-full bg-brand px-5 py-3 font-heading text-sm font-semibold text-white shadow-lg shadow-brand/30 md:flex"
          >
            <Calendar size={16} />
            Book Demo
          </motion.a>
        )}
      </AnimatePresence>

      {/* Mobile bottom action bar */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--bg-elevated)]/95 p-3 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg gap-2">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] font-heading text-sm font-semibold text-white"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <a
            href={siteConfig.urls.demo}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand font-heading text-sm font-semibold text-white"
          >
            <Calendar size={16} />
            Book Demo
          </a>
        </div>
      </div>

      {/* Desktop WhatsApp FAB */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition hover:scale-105 md:flex"
      >
        <MessageCircle size={26} />
      </a>
    </>
  )
}

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onLeave = (e: MouseEvent) => {
      if (shown || e.clientY > 8) return
      setOpen(true)
      setShown(true)
    }
    document.addEventListener('mouseout', onLeave)
    return () => document.removeEventListener('mouseout', onLeave)
  }, [shown])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="glow-border relative mb-16 w-full max-w-md rounded-3xl bg-[var(--bg-elevated)] p-6 shadow-2xl sm:mb-0 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg text-[var(--fg-muted)] hover:bg-[var(--fg)]/5"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <p className="mb-2 text-sm font-semibold tracking-wide text-brand uppercase">
              Before you go
            </p>
            <h3 className="font-display pr-8 text-xl font-bold sm:text-2xl">
              See {siteConfig.businessName} in action
            </h3>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Book a free demo and discover how AI-powered WhatsApp can grow your revenue.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button href={siteConfig.urls.demo} className="min-h-12 flex-1">
                Book Free Demo
              </Button>
              <Button
                variant="secondary"
                className="min-h-12 flex-1"
                onClick={() => setOpen(false)}
              >
                Maybe later
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function LiveActivityWidget() {
  const [index, setIndex] = useState(0)
  const items = siteConfig.liveActivity

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 4000)
    return () => clearInterval(id)
  }, [items.length])

  return (
    <div className="pointer-events-none fixed bottom-24 left-5 z-30 hidden max-w-xs lg:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 12, x: -8 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="glass pointer-events-auto rounded-2xl px-4 py-3 shadow-lg"
        >
          <div className="flex items-start gap-3">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand animate-pulse" />
            <div>
              <p className="text-sm font-medium">{items[index].text}</p>
              <p className="text-xs text-[var(--fg-muted)]">{items[index].time}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
