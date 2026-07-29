import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { Button } from '@/components/ui/Button'
import { FadeIn, SectionHeading } from '@/components/ui/Section'

export function AIAgent() {
  const { aiAgent } = siteConfig

  return (
    <section id="ai-agent" className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-brand/20 blur-[100px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-sky-500/15 blur-[120px]" />
      </div>
      <div className="container-max section-pad relative">
        <SectionHeading
          light
          eyebrow="AI Agent Experience"
          title={aiAgent.heading}
          subtitle={aiAgent.subheading}
        />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <ul className="space-y-3">
              {aiAgent.capabilities.map((cap, i) => (
                <motion.li
                  key={cap}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/20 text-brand-light">
                    <Check size={14} />
                  </span>
                  <span className="text-sm md:text-base">{cap}</span>
                </motion.li>
              ))}
            </ul>
            <Button href="/contact" size="lg" className="mt-8">
              {aiAgent.cta}
            </Button>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="glow-border rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur md:p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand-light" />
                <span className="text-xs tracking-wide text-slate-400 uppercase">
                  Live conversation
                </span>
              </div>
              <div className="space-y-3">
                {aiAgent.conversations.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.15 }}
                    className={`flex ${msg.from === 'ai' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.from === 'ai'
                          ? 'rounded-tl-sm bg-brand/20 text-slate-100'
                          : 'rounded-tr-sm bg-white/10 text-slate-100'
                      }`}
                    >
                      {msg.from === 'ai' && (
                        <p className="mb-1 text-[10px] font-semibold tracking-wide text-brand-light uppercase">
                          AI Agent
                        </p>
                      )}
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
