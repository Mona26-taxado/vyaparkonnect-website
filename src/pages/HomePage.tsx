import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { Hero } from '@/components/sections/Hero'
import { FadeIn, SectionHeading } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { siteConfig } from '@/config/site.config'
import { whatsappLink } from '@/lib/brand'

/** Main landing — 7 sections on one page */
export function HomePage() {
  useEffect(() => {
    document.title = siteConfig.seo.title
  }, [])

  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Platform preview */}
      <section id="platform" className="section-pad scroll-mt-24">
        <div className="container-max">
          <SectionHeading
            eyebrow="Platform"
            title="The complete WhatsApp business operating system"
            subtitle="Inbox, CRM, automation, campaigns and analytics — one platform for modern teams."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.features.items
              .filter((f) => f.visible)
              .slice(0, 6)
              .map((f, i) => (
                <FadeIn key={f.id} delay={i * 0.03}>
                  <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <DynamicIcon name={f.icon} size={20} />
                    </div>
                    <h3 className="font-heading font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{f.description}</p>
                  </article>
                </FadeIn>
              ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/platform"
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand hover:underline"
            >
              Explore Platform <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. AI Solutions */}
      <section id="ai-solutions" className="scroll-mt-24 bg-ink text-white">
        <div className="container-max section-pad">
          <SectionHeading
            light
            eyebrow="AI Solutions"
            title={siteConfig.aiAgent.heading}
            subtitle={siteConfig.aiAgent.subheading}
          />
          <div className="grid gap-10 lg:grid-cols-2">
            <ul className="space-y-3">
              {siteConfig.aiAgent.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm sm:text-base"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/20 text-brand-light">
                    <Check size={14} />
                  </span>
                  {cap}
                </li>
              ))}
            </ul>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6">
              <p className="mb-4 text-xs tracking-widest text-slate-400 uppercase">Sample chat</p>
              <div className="space-y-3">
                {siteConfig.aiAgent.conversations.map((msg, i) => (
                  <div key={i} className={`flex ${msg.from === 'ai' ? 'justify-start' : 'justify-end'}`}>
                    <div
                      className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm ${
                        msg.from === 'ai' ? 'bg-brand/20' : 'bg-white/10'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/ai-solutions"
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-light hover:underline"
            >
              Explore AI Solutions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Industries */}
      <section id="industries" className="section-pad scroll-mt-24 bg-[var(--section-alt)]">
        <div className="container-max">
          <SectionHeading
            eyebrow="Industries"
            title="Built for every industry"
            subtitle="Healthcare, retail, finance, education and more."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {siteConfig.industries.slice(0, 8).map((ind, i) => (
              <FadeIn key={ind.name} delay={i * 0.03}>
                <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <DynamicIcon name={ind.icon} size={20} />
                  </div>
                  <h3 className="font-heading font-semibold">{ind.name}</h3>
                  <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{ind.example}</p>
                </article>
              </FadeIn>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand hover:underline"
            >
              View All Industries <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Pricing */}
      <section id="pricing" className="section-pad scroll-mt-24">
        <div className="container-max">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans that scale with you"
            subtitle="Transparent platform pricing. Meta messaging charges billed separately."
          />
          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
            {siteConfig.pricing.plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-3xl border p-6 sm:p-7 ${
                  plan.highlighted
                    ? 'border-brand/50 bg-brand/5 shadow-lg shadow-brand/10'
                    : 'border-[var(--border)] bg-[var(--bg-elevated)]'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                    Most Popular
                  </span>
                )}
                <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">{plan.description}</p>
                <p className="font-display mt-5 text-4xl font-bold">
                  {plan.price}
                  <span className="text-base font-medium text-[var(--fg-muted)]">{plan.period}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {plan.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex gap-2 text-sm">
                      <span className="text-brand">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Button
                  href={plan.id === 'enterprise' ? '/contact' : siteConfig.urls.trial}
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  className="mt-8 w-full min-h-12"
                >
                  {plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand hover:underline"
            >
              Full Pricing Details <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. About */}
      <section id="about" className="section-pad scroll-mt-24 bg-[var(--section-alt)]">
        <div className="container-max">
          <SectionHeading
            eyebrow="About"
            title={`About ${siteConfig.businessName}`}
            subtitle="AI-powered WhatsApp conversations, automation and CRM for modern businesses."
          />
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[var(--fg-muted)] leading-relaxed">
              {siteConfig.businessName} helps teams grow through one intelligent platform — WhatsApp
              Business API, AI agents, CRM, broadcasts and automation. Product of{' '}
              {siteConfig.contact.companyLegalName}.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand hover:underline"
            >
              Learn More About Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Contact */}
      <ContactSection />

      <section className="bg-ink text-white">
        <div className="container-max section-pad text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl md:text-4xl">
            {siteConfig.finalCta.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            {siteConfig.finalCta.description}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={siteConfig.urls.demo} size="lg" className="min-h-12">
              {siteConfig.finalCta.primaryCta}
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="min-h-12 border-white/20 text-white hover:bg-white/10"
            >
              {siteConfig.finalCta.secondaryCta}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

function ContactSection() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="section-pad scroll-mt-24">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s talk about your growth goals"
          subtitle="Book a demo or send your requirements — we’re here to help."
        />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="text-xs font-semibold tracking-widest text-brand uppercase">Phone</p>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="mt-2 block font-heading text-lg font-semibold hover:text-brand"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="text-xs font-semibold tracking-widest text-brand uppercase">Email</p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-2 block font-heading text-lg font-semibold hover:text-brand"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <Button href={whatsappLink()} variant="whatsapp" className="w-full min-h-12">
              Chat on WhatsApp
            </Button>
            <Link to="/contact" className="block text-center text-sm font-semibold text-brand hover:underline">
              Open full contact page →
            </Link>
          </div>

          {sent ? (
            <div className="flex items-center justify-center rounded-3xl border border-brand/30 bg-brand/10 p-10 text-center">
              <div>
                <p className="font-display text-2xl font-bold">Thank you!</p>
                <p className="mt-2 text-[var(--fg-muted)]">We’ll respond within one business day.</p>
              </div>
            </div>
          ) : (
            <form
              className="grid gap-4 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:grid-cols-2 sm:p-8"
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
                    className="min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
                  />
                </label>
              ))}
              <label className="block text-sm sm:col-span-2">
                <span className="mb-1.5 block font-medium">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
                />
              </label>
              <div className="sm:col-span-2">
                <Button type="submit" className="w-full min-h-12">
                  Book Free Demo
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
