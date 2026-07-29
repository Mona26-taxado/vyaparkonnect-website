import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '@/config/site.config'
import { FadeIn, SectionHeading } from '@/components/ui/Section'

const previewContent: Record<
  string,
  { rows: { label: string; value: string }[]; metric: string; metricLabel: string }
> = {
  inbox: {
    rows: [
      { label: 'Open chats', value: '128' },
      { label: 'Avg first response', value: '42s' },
      { label: 'Assigned agents', value: '14' },
      { label: 'SLA met', value: '97%' },
    ],
    metric: '97%',
    metricLabel: 'SLA compliance',
  },
  automation: {
    rows: [
      { label: 'Active flows', value: '36' },
      { label: 'Triggered today', value: '2.4k' },
      { label: 'Conversion lift', value: '+28%' },
      { label: 'Errors', value: '0.2%' },
    ],
    metric: '36',
    metricLabel: 'Live workflows',
  },
  ai: {
    rows: [
      { label: 'Resolved by AI', value: '68%' },
      { label: 'Handovers', value: '32%' },
      { label: 'Knowledge docs', value: '214' },
      { label: 'CSAT', value: '4.8' },
    ],
    metric: '68%',
    metricLabel: 'AI resolution',
  },
  crm: {
    rows: [
      { label: 'Open deals', value: '86' },
      { label: 'Pipeline value', value: '₹42L' },
      { label: 'Won this month', value: '19' },
      { label: 'Avg cycle', value: '11d' },
    ],
    metric: '₹42L',
    metricLabel: 'Pipeline',
  },
  campaigns: {
    rows: [
      { label: 'Sent today', value: '18.2k' },
      { label: 'Read rate', value: '72%' },
      { label: 'Click rate', value: '18%' },
      { label: 'Opt-outs', value: '0.4%' },
    ],
    metric: '72%',
    metricLabel: 'Read rate',
  },
  analytics: {
    rows: [
      { label: 'Conversations', value: '9.1k' },
      { label: 'Leads created', value: '640' },
      { label: 'Revenue attributed', value: '₹8.4L' },
      { label: 'Agent util.', value: '81%' },
    ],
    metric: '₹8.4L',
    metricLabel: 'Attributed revenue',
  },
}

export function PlatformPreview() {
  const tabs = siteConfig.platformTabs
  const [active, setActive] = useState(tabs[0].id)
  const current = tabs.find((t) => t.id === active)!
  const preview = previewContent[active]

  return (
    <section id="platform" className="section-pad bg-[var(--section-alt)]">
      <div className="container-max">
        <SectionHeading
          eyebrow="Platform Preview"
          title="One intelligent workspace for every conversation"
          subtitle="Switch between inbox, automation, AI, CRM, campaigns and analytics — all connected."
        />
        <FadeIn>
          <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  active === tab.id
                    ? 'bg-brand text-white shadow-md shadow-brand/30'
                    : 'border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-brand/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeIn>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <FadeIn>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-display text-2xl font-bold md:text-3xl">{current.title}</h3>
                <p className="mt-3 text-[var(--fg-muted)]">{current.description}</p>
                <ul className="mt-6 space-y-3">
                  {preview.rows.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm"
                    >
                      <span className="text-[var(--fg-muted)]">{row.label}</span>
                      <span className="font-semibold">{row.value}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </FadeIn>
          <FadeIn delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active + '-panel'}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className="glow-border relative overflow-hidden rounded-3xl border border-[var(--border)] bg-ink p-6 text-white shadow-2xl"
              >
                <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand/30 blur-3xl" />
                <p className="text-xs tracking-widest text-slate-400 uppercase">{current.label}</p>
                <p className="font-display mt-4 text-5xl font-bold text-brand-light">
                  {preview.metric}
                </p>
                <p className="mt-1 text-slate-300">{preview.metricLabel}</p>
                <div className="mt-8 grid grid-cols-3 gap-2">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-16 rounded-xl bg-white/5"
                      style={{
                        opacity: 0.35 + ((i * 17) % 50) / 100,
                        background: `linear-gradient(135deg, rgba(20,184,166,${0.08 + (i % 3) * 0.08}), rgba(14,165,233,0.06))`,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
