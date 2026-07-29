import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { FadeIn, SectionHeading } from '@/components/ui/Section'

export function AutomationFlow() {
  const steps = siteConfig.automationFlow

  return (
    <section id="automation" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Business Automation"
          title="From first message to closed deal — fully orchestrated"
          subtitle="Every step connected. Every handoff intelligent. Watch how conversations convert."
        />
        <div className="mx-auto flex max-w-xl flex-col items-center">
          {steps.map((step, i) => (
            <FadeIn key={step} delay={i * 0.08} className="flex w-full flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className={`glow-border w-full rounded-2xl border px-6 py-4 text-center font-heading font-semibold ${
                  i === steps.length - 1
                    ? 'border-brand/40 bg-brand/10 text-brand'
                    : 'border-[var(--border)] bg-[var(--bg-elevated)]'
                }`}
              >
                <span className="mr-2 text-xs text-[var(--fg-muted)]">{String(i + 1).padStart(2, '0')}</span>
                {step}
              </motion.div>
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true }}
                  className="my-1 flex h-8 flex-col items-center justify-center text-brand"
                >
                  <div className="h-full w-px bg-gradient-to-b from-brand/20 to-brand" />
                  <ArrowDown size={16} className="-mt-1" />
                </motion.div>
              )}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
