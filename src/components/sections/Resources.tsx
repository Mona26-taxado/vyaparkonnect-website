import { useMemo, useState } from 'react'
import { siteConfig } from '@/config/site.config'
import { FadeIn, SectionHeading } from '@/components/ui/Section'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { Button } from '@/components/ui/Button'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { whatsappLink } from '@/lib/brand'

export function Resources() {
  return (
    <section id="resources" className="section-pad bg-[var(--section-alt)]">
      <div className="container-max">
        <SectionHeading
          eyebrow="Blog & Resources"
          title="Learn, build and scale faster"
          subtitle="Guides, docs, tutorials and stories to help your team win on WhatsApp."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.resources.map((r, i) => (
            <FadeIn key={r.title} delay={i * 0.05}>
              <a
                href="/contact"
                className="group flex h-full items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition hover:border-brand/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-ink">
                  <DynamicIcon name={r.icon} size={20} />
                </span>
                <div>
                  <h3 className="font-heading font-semibold">{r.title}</h3>
                  <p className="mt-1 text-sm text-[var(--fg-muted)]">{r.description}</p>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section-pad">
      <div className="container-max max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          subtitle="Everything you need to know before getting started."
        />
        <div className="space-y-3">
          {siteConfig.faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <FadeIn key={faq.question} delay={i * 0.03}>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading text-sm font-semibold md:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[var(--fg-muted)] transition ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[var(--border)] px-5 py-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ROICalculator() {
  const d = siteConfig.roi.defaults
  const [leads, setLeads] = useState(d.monthlyLeads)
  const [rate, setRate] = useState(d.conversionRate)
  const [deal, setDeal] = useState(d.avgDealValue)
  const [hours, setHours] = useState(d.agentHoursSaved)
  const [hourly, setHourly] = useState(d.hourlyCost)

  const { revenue, savings, total } = useMemo(() => {
    const revenue = Math.round(leads * (rate / 100) * deal)
    const savings = Math.round(hours * hourly)
    return { revenue, savings, total: revenue + savings }
  }, [leads, rate, deal, hours, hourly])

  return (
    <section className="section-pad bg-[var(--section-alt)]">
      <div className="container-max">
        <SectionHeading
          eyebrow="ROI Calculator"
          title={siteConfig.roi.heading}
          subtitle={siteConfig.roi.subheading}
        />
        <FadeIn>
          <div className="mx-auto grid max-w-4xl gap-8 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 md:grid-cols-2 md:p-8">
            <div className="space-y-5">
              <Slider label="Monthly leads" value={leads} min={50} max={5000} step={50} onChange={setLeads} />
              <Slider label="Conversion rate %" value={rate} min={1} max={40} step={1} onChange={setRate} />
              <Slider label="Avg deal value (₹)" value={deal} min={1000} max={100000} step={500} onChange={setDeal} />
              <Slider label="Agent hours saved / mo" value={hours} min={5} max={200} step={5} onChange={setHours} />
              <Slider label="Hourly cost (₹)" value={hourly} min={100} max={2000} step={50} onChange={setHourly} />
            </div>
            <div className="flex flex-col justify-center rounded-2xl bg-ink p-6 text-white">
              <p className="text-xs tracking-widest text-slate-400 uppercase">Estimated monthly impact</p>
              <p className="font-display mt-3 text-3xl font-bold text-brand-light sm:text-4xl">
                ₹{total.toLocaleString('en-IN')}
              </p>
              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Attributed revenue</span>
                  <span>₹{revenue.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time savings</span>
                  <span>₹{savings.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <Button href={siteConfig.urls.demo} className="mt-8">
                Book Demo to Validate
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-brand font-semibold">{value.toLocaleString('en-IN')}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--color-brand)]"
      />
    </label>
  )
}

export function Scheduling() {
  const [slot, setSlot] = useState(siteConfig.scheduling.slots[0])
  const [sent, setSent] = useState(false)

  return (
    <section className="section-pad">
      <div className="container-max max-w-3xl">
        <SectionHeading
          title={siteConfig.scheduling.heading}
          subtitle={siteConfig.scheduling.subheading}
        />
        <FadeIn>
          {sent ? (
            <div className="rounded-2xl border border-brand/30 bg-brand/10 p-8 text-center">
              <p className="font-heading text-lg font-semibold">You’re booked for {slot}</p>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                Our team will confirm via email and WhatsApp shortly.
              </p>
            </div>
          ) : (
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 md:p-8">
              <p className="mb-3 text-sm font-medium">Select a time (IST)</p>
              <div className="mb-6 flex flex-wrap gap-2">
                {siteConfig.scheduling.slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      slot === s
                        ? 'bg-brand text-ink'
                        : 'border border-[var(--border)] hover:border-brand/40'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <Button onClick={() => setSent(true)}>Confirm Call Slot</Button>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="section-pad bg-[var(--section-alt)]">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s talk about your growth goals"
          subtitle="Tell us about your business — we’ll tailor a demo around your use case."
        />
        <FadeIn>
          <div className="mx-auto max-w-2xl rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 md:p-8">
            {sent ? (
              <div className="py-10 text-center">
                <p className="font-display text-2xl font-bold">Thank you!</p>
                <p className="mt-2 text-[var(--fg-muted)]">
                  We’ve received your enquiry and will respond within one business day.
                </p>
              </div>
            ) : (
              <form
                className="grid gap-4 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
              >
                {[
                  { name: 'name', label: 'Name', type: 'text' },
                  { name: 'business', label: 'Business', type: 'text' },
                  { name: 'phone', label: 'Phone', type: 'tel' },
                  { name: 'email', label: 'Email', type: 'email' },
                ].map((f) => (
                  <label key={f.name} className="block text-sm">
                    <span className="mb-1.5 block font-medium">{f.label}</span>
                    <input
                      required
                      name={f.name}
                      type={f.type}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
                    />
                  </label>
                ))}
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium">Business Type</span>
                  <select
                    name="businessType"
                    required
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
                  >
                    <option value="">Select…</option>
                    {siteConfig.industries.map((ind) => (
                      <option key={ind.name} value={ind.name}>
                        {ind.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium">Requirements</span>
                  <input
                    name="requirements"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
                    placeholder="AI agent, broadcasts, CRM…"
                  />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium">Message</span>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
                  />
                </label>
                <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row">
                  <Button type="submit" className="flex-1">
                    Book Free Demo
                  </Button>
                  <Button
                    type="button"
                    variant="whatsapp"
                    href={whatsappLink()}
                    className="flex-1"
                  >
                    Chat on WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export function FinalCTA() {
  const { finalCta } = siteConfig
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/25 blur-[100px]" />
      </div>
      <div className="container-max section-pad relative text-center">
        <FadeIn>
          <h2 className="font-display mx-auto max-w-3xl text-3xl font-bold tracking-tight text-balance md:text-5xl">
            {finalCta.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">{finalCta.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" href={siteConfig.urls.demo}>
              {finalCta.primaryCta}
            </Button>
            <Button size="lg" variant="outline" href={siteConfig.urls.trial} className="border-white/20 text-white hover:bg-white/10">
              {finalCta.secondaryCta}
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-max max-w-3xl text-center">
        <SectionHeading
          eyebrow="About"
          title={`Built for businesses that grow on conversation`}
          subtitle={`${siteConfig.businessName} helps modern teams automate WhatsApp engagement with AI agents, CRM, campaigns and automation — without stitching together five different tools.`}
        />
      </div>
    </section>
  )
}
