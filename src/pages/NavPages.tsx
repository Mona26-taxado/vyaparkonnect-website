import { Link } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero'
import {
  BulletList,
  ContentSection,
  FeatureGrid,
  PageBreadcrumb,
  PageCTA,
  usePageTitle,
} from '@/components/ui/PageBlocks'
import { FadeIn, SectionHeading } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { siteConfig } from '@/config/site.config'

export function PlatformPage() {
  usePageTitle('Platform')

  const modules = [
    {
      title: 'Unified Inbox',
      description: 'Assign chats, add notes, track SLAs and collaborate in one shared inbox.',
      icon: 'Inbox',
    },
    {
      title: 'Automation Builder',
      description: 'Visual workflows for triggers, conditions, delays and multi-step actions.',
      icon: 'Workflow',
    },
    {
      title: 'CRM Pipeline',
      description: 'Move deals across stages with full conversation context attached.',
      icon: 'Contact',
    },
    {
      title: 'Campaign Engine',
      description: 'Segment audiences and launch WhatsApp broadcasts with analytics.',
      icon: 'Megaphone',
    },
    {
      title: 'Live Analytics',
      description: 'Response time, conversion, agent performance and campaign ROI.',
      icon: 'BarChart3',
    },
    {
      title: 'API & Webhooks',
      description: 'Connect your stack with secure REST APIs and real-time events.',
      icon: 'Code2',
    },
  ]

  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="The complete WhatsApp business operating system"
        subtitle="Inbox, CRM, automation, campaigns and analytics — one platform built for modern sales and support teams."
        image={siteConfig.pageHeroImages.platform}
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="Platform" />
          <FeatureGrid items={modules} />
        </div>
      </section>

      <ContentSection
        alt
        eyebrow="All products"
        title="Everything included in the platform"
        subtitle="AI, inbox, CRM, campaigns, templates, analytics and developer tools — one suite."
      >
        <FeatureGrid
          items={siteConfig.features.items
            .filter((f) => f.visible)
            .map((f) => ({
              title: f.title,
              description: f.description,
              icon: f.icon,
            }))}
        />
      </ContentSection>

      <section className="section-pad relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
        <div className="container-max relative">
          <SectionHeading
            eyebrow="How it works"
            title="From first message to closed deal"
            subtitle="A connected workflow that keeps every customer touchpoint organised."
          />

          {(() => {
            const flowIcons = [
              'MessageCircle',
              'Bot',
              'FileText',
              'Users',
              'CalendarCheck',
              'BarChart3',
              'Trophy',
            ]
            const steps = siteConfig.automationFlow

            return (
              <>
                {/* Desktop / tablet flow */}
                <div className="relative hidden md:block">
                  <div className="pointer-events-none absolute top-[2.75rem] right-[8%] left-[8%] h-0.5 bg-gradient-to-r from-brand/20 via-brand to-brand/20" />
                  <div className="grid grid-cols-7 gap-3">
                    {steps.map((step, i) => {
                      const isLast = i === steps.length - 1
                      return (
                        <FadeIn key={step} delay={i * 0.06}>
                          <div className="relative flex flex-col items-center text-center">
                            <div
                              className={`relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border transition duration-300 ${
                                isLast
                                  ? 'border-brand bg-brand text-white shadow-[0_12px_28px_-10px_rgba(34,197,94,0.7)]'
                                  : 'border-[var(--border)] bg-[var(--bg-elevated)] text-brand hover:border-brand/40 hover:shadow-[0_12px_28px_-14px_rgba(34,197,94,0.4)]'
                              }`}
                            >
                              <DynamicIcon name={flowIcons[i] ?? 'Sparkles'} size={22} />
                              <span
                                className={`absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                                  isLast
                                    ? 'bg-ink text-brand-light'
                                    : 'bg-brand/15 text-brand-dark'
                                }`}
                              >
                                {String(i + 1).padStart(2, '0')}
                              </span>
                            </div>
                            <p
                              className={`font-heading text-sm font-semibold leading-snug ${
                                isLast ? 'text-brand' : 'text-[var(--fg)]'
                              }`}
                            >
                              {step}
                            </p>
                          </div>
                        </FadeIn>
                      )
                    })}
                  </div>
                </div>

                {/* Mobile vertical timeline */}
                <div className="md:hidden">
                  <ol className="relative mx-auto max-w-md space-y-0">
                    {steps.map((step, i) => {
                      const isLast = i === steps.length - 1
                      return (
                        <FadeIn key={step} delay={i * 0.05}>
                          <li className="relative flex gap-4 pb-6 last:pb-0">
                            {i < steps.length - 1 && (
                              <span className="absolute top-12 bottom-0 left-[1.35rem] w-px bg-gradient-to-b from-brand to-brand/20" />
                            )}
                            <div
                              className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                isLast
                                  ? 'bg-brand text-white shadow-lg shadow-brand/30'
                                  : 'border border-[var(--border)] bg-[var(--bg-elevated)] text-brand'
                              }`}
                            >
                              <DynamicIcon name={flowIcons[i] ?? 'Sparkles'} size={18} />
                            </div>
                            <div
                              className={`min-w-0 flex-1 rounded-2xl border px-4 py-3 ${
                                isLast
                                  ? 'border-brand/40 bg-brand/10'
                                  : 'border-[var(--border)] bg-[var(--bg-elevated)]'
                              }`}
                            >
                              <p className="text-[10px] font-semibold tracking-wider text-brand uppercase">
                                Step {String(i + 1).padStart(2, '0')}
                              </p>
                              <p
                                className={`font-heading mt-0.5 text-sm font-semibold ${
                                  isLast ? 'text-brand-dark' : ''
                                }`}
                              >
                                {step}
                              </p>
                            </div>
                          </li>
                        </FadeIn>
                      )
                    })}
                  </ol>
                </div>
              </>
            )
          })()}

          <FadeIn delay={0.35}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10">
              {['AI + human handoff', 'CRM synced', 'Zero lost leads'].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-muted)]"
                >
                  {label}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-[var(--section-alt)]">
        <div className="pointer-events-none absolute inset-0 mesh-bg opacity-60" />
        <div className="container-max relative">
          <SectionHeading
            eyebrow="Integrations & security"
            title="Enterprise-ready by design"
            subtitle="Connect your stack and protect every conversation with controls built for serious teams."
          />

          <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
            {/* Integrations */}
            <FadeIn>
              <div className="relative h-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/10 blur-3xl" />
                <div className="relative mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-widest text-brand uppercase">
                      Integrations
                    </p>
                    <h3 className="font-heading mt-1 text-xl font-semibold sm:text-2xl">
                      Connect your tools
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-[var(--fg-muted)]">
                      CRM, sheets, payments, calendars and ERP — wired through API, webhooks and
                      Zapier.
                    </p>
                  </div>
                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/15 text-brand sm:flex">
                    <DynamicIcon name="Share2" size={22} />
                  </div>
                </div>

                <div className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                  {siteConfig.integrations.map((item, i) => (
                    <FadeIn key={item.name} delay={i * 0.03}>
                      <div className="group flex flex-col items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-4 text-center transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-white hover:shadow-[0_12px_32px_-16px_rgba(34,197,94,0.45)]">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-brand/5 text-brand transition group-hover:scale-105 group-hover:from-brand/30">
                          <DynamicIcon name={item.icon} size={20} />
                        </div>
                        <span className="text-xs font-semibold sm:text-sm">{item.name}</span>
                      </div>
                    </FadeIn>
                  ))}
                </div>

                <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-5">
                  {['REST API', 'Webhooks', 'Zapier'].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-medium text-brand-dark"
                    >
                      {chip}
                    </span>
                  ))}
                  <span className="text-xs text-[var(--fg-muted)]">+ custom connectors</span>
                </div>
              </div>
            </FadeIn>

            {/* Security */}
            <FadeIn delay={0.08}>
              <div className="relative h-full overflow-hidden rounded-3xl bg-ink p-5 text-white sm:p-7">
                <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand/25 blur-3xl" />
                <div className="pointer-events-none absolute -right-10 top-10 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl" />
                <div className="relative mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-widest text-brand-light uppercase">
                      Security
                    </p>
                    <h3 className="font-heading mt-1 text-xl font-semibold sm:text-2xl">
                      Security controls
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-slate-300">
                      Encryption, permissions, backups and auditability — built for enterprise
                      policies.
                    </p>
                  </div>
                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/20 text-brand-light sm:flex">
                    <DynamicIcon name="ShieldCheck" size={22} />
                  </div>
                </div>

                <ul className="relative space-y-2.5">
                  {siteConfig.security.map((item, i) => (
                    <FadeIn key={item.title} delay={0.05 + i * 0.03}>
                      <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 transition hover:border-brand/30 hover:bg-white/10">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/20 text-brand-light">
                          <DynamicIcon name={item.icon} size={16} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-heading text-sm font-semibold">{item.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    </FadeIn>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <PageCTA
        title="See the platform in a live demo"
        subtitle="We’ll walk you through inbox, automation, CRM and campaigns for your use case."
      />
    </>
  )
}

export function AISolutionsPage() {
  usePageTitle('AI Solutions')

  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        title={siteConfig.aiAgent.heading}
        subtitle={siteConfig.aiAgent.subheading}
        image={siteConfig.pageHeroImages.aiSolutions}
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="AI Solutions" />
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">What your AI employee does</h2>
              <div className="mt-6">
                <BulletList items={siteConfig.aiAgent.capabilities} />
              </div>
              <Button href={siteConfig.urls.demo} className="mt-8 min-h-12">
                Experience AI
              </Button>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-ink p-5 text-white sm:p-6">
              <p className="mb-4 text-xs tracking-widest text-slate-400 uppercase">Sample conversation</p>
              <div className="space-y-3">
                {siteConfig.aiAgent.conversations.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.from === 'ai' ? 'justify-start' : 'justify-end'}`}
                  >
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
        </div>
      </section>

      <ContentSection
        alt
        eyebrow="AI Capabilities"
        title="Intelligence across every conversation"
      >
        <FeatureGrid items={siteConfig.aiCapabilities} />
      </ContentSection>

      <PageCTA
        title="Put AI to work on WhatsApp today"
        subtitle="Train on your knowledge base, set escalation rules and go live in days."
      />
    </>
  )
}

export function ProductsPage() {
  usePageTitle('Products')

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Product suite for sales, support and growth"
        subtitle="Choose the modules you need — or run the full stack as one connected system."
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="Products" />
          <FeatureGrid
            items={siteConfig.features.items
              .filter((f) => f.visible)
              .map((f) => ({
                title: f.title,
                description: f.description,
                icon: f.icon,
              }))}
          />
        </div>
      </section>

      <ContentSection
        alt
        eyebrow="Compare"
        title="What’s included by plan"
      >
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[var(--section-alt)]">
              <tr>
                <th className="px-4 py-3 font-heading">Feature</th>
                <th className="px-4 py-3 font-heading">Starter</th>
                <th className="px-4 py-3 font-heading text-brand">Business</th>
                <th className="px-4 py-3 font-heading">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {siteConfig.comparison.rows.map((row) => (
                <tr key={row.feature} className="border-t border-[var(--border)]">
                  <td className="px-4 py-3 font-medium">{row.feature}</td>
                  <td className="px-4 py-3 text-[var(--fg-muted)]">{row.starter}</td>
                  <td className="px-4 py-3">{row.business}</td>
                  <td className="px-4 py-3 text-[var(--fg-muted)]">{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 text-center">
          <Link to="/pricing" className="font-semibold text-brand hover:underline">
            See full pricing →
          </Link>
        </div>
      </ContentSection>

      <PageCTA
        title="Pick the products your team needs"
        subtitle="We’ll help you configure the right modules during onboarding."
      />
    </>
  )
}

export function IndustriesPage() {
  usePageTitle('Industries')

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="WhatsApp automation for every industry"
        subtitle="Pre-built playbooks for healthcare, retail, finance, education and more."
        image={siteConfig.pageHeroImages.industries}
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="Industries" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.industries.map((ind, i) => (
              <FadeIn key={ind.name} delay={i * 0.03}>
                <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <DynamicIcon name={ind.icon} size={20} />
                  </div>
                  <h3 className="font-heading font-semibold">{ind.name}</h3>
                  <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{ind.example}</p>
                  <Link to="/contact" className="mt-4 inline-block text-sm font-semibold text-brand">
                    Get industry playbook →
                  </Link>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ContentSection
        alt
        eyebrow="Success stories"
        title="Results across industries"
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {siteConfig.caseStudies.map((study) => (
            <article
              key={study.business}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
            >
              <p className="text-xs font-semibold tracking-widest text-brand uppercase">
                {study.industry}
              </p>
              <h3 className="font-display mt-2 text-xl font-bold">{study.business}</h3>
              <p className="mt-3 text-sm text-[var(--fg-muted)]">{study.challenge}</p>
              <p className="mt-3 text-sm font-semibold text-brand">{study.results}</p>
            </article>
          ))}
        </div>
      </ContentSection>

      <PageCTA
        title="Get an industry-specific demo"
        subtitle="We’ll show automations tailored to your vertical and customer journey."
      />
    </>
  )
}

export function PricingPage() {
  usePageTitle('Pricing')

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple plans that scale with you"
        subtitle="Transparent platform pricing. Meta messaging charges billed separately."
        image={siteConfig.pageHeroImages.pricing}
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="Pricing" />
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
                  {plan.features.map((f) => (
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
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-[var(--fg-muted)]">
            {siteConfig.pricing.disclaimer}
          </p>
        </div>
      </section>

      <ContentSection eyebrow="FAQ" title="Pricing questions">
        <div className="mx-auto max-w-3xl space-y-3">
          {siteConfig.faqs
            .filter((f) =>
              /pricing|secure|migrate|integrate|onboarding/i.test(f.question + f.answer)
            )
            .map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4"
              >
                <summary className="cursor-pointer font-heading font-semibold">{faq.question}</summary>
                <p className="mt-3 text-sm text-[var(--fg-muted)]">{faq.answer}</p>
              </details>
            ))}
        </div>
      </ContentSection>

      <PageCTA
        title="Ready to choose a plan?"
        subtitle="Book a demo and we’ll recommend the right plan for your volume."
      />
    </>
  )
}

export function ResourcesPage() {
  usePageTitle('Resources')

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Guides, docs and learning resources"
        subtitle="Everything your team needs to launch and scale WhatsApp engagement."
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="Resources" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.resources.map((r) => (
              <article
                key={r.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <DynamicIcon name={r.icon} size={20} />
                </div>
                <h3 className="font-heading font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{r.description}</p>
                <Link to="/contact" className="mt-4 inline-block text-sm font-semibold text-brand">
                  Open resource →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContentSection alt eyebrow="From customers" title="What teams say">
        <div className="grid gap-5 md:grid-cols-3">
          {siteConfig.testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <p className="text-sm text-[var(--fg-muted)]">“{t.quote}”</p>
              <footer className="mt-4 text-sm font-semibold">
                {t.name}
                <span className="block text-xs font-normal text-[var(--fg-muted)]">
                  {t.role}, {t.company}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </ContentSection>

      <PageCTA
        title="Need help getting started?"
        subtitle="Talk to our team for docs, onboarding and implementation support."
      />
    </>
  )
}

export function AboutPage() {
  usePageTitle('About')

  return (
    <>
      <PageHero
        eyebrow="About"
        title={`About ${siteConfig.businessName}`}
        subtitle="We help businesses grow through AI-powered WhatsApp conversations, automation and CRM."
        image={siteConfig.pageHeroImages.about}
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="About" />
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Our mission</h2>
              <p className="mt-4 text-[var(--fg-muted)] leading-relaxed">
                {siteConfig.businessName} is built for teams that want one intelligent platform for
                customer communication — not five disconnected tools. We combine WhatsApp Business
                API, AI agents, CRM, broadcasts and automation into a single product experience.
              </p>
              <p className="mt-4 text-[var(--fg-muted)] leading-relaxed">
                Product of {siteConfig.contact.companyLegalName}, based in Bangalore, India.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--section-alt)] p-6">
              <h3 className="font-heading font-semibold">Company details</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-[var(--fg-muted)]">Legal name</dt>
                  <dd className="font-medium">{siteConfig.contact.companyLegalName}</dd>
                </div>
                <div>
                  <dt className="text-[var(--fg-muted)]">Email</dt>
                  <dd className="font-medium">{siteConfig.contact.email}</dd>
                </div>
                <div>
                  <dt className="text-[var(--fg-muted)]">Phone</dt>
                  <dd className="font-medium">{siteConfig.contact.phone}</dd>
                </div>
                <div>
                  <dt className="text-[var(--fg-muted)]">Address</dt>
                  <dd className="font-medium">{siteConfig.contact.address}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <ContentSection alt eyebrow="Trust" title="Security & reliability">
        <FeatureGrid
          items={siteConfig.security.slice(0, 6).map((s) => ({
            title: s.title,
            description: s.description,
            icon: s.icon,
          }))}
        />
      </ContentSection>

      <PageCTA
        title="Want to partner with us?"
        subtitle="Reach out for product demos, partnerships and enterprise onboarding."
      />
    </>
  )
}

export function ContactPage() {
  usePageTitle('Contact')

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your growth goals"
        subtitle="Book a demo, chat on WhatsApp, or send us your requirements."
        image={siteConfig.pageHeroImages.contact}
      />
      <section className="section-pad !pt-8">
        <div className="container-max">
          <PageBreadcrumb current="Contact" />
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <p className="text-xs font-semibold tracking-widest text-brand uppercase">Phone</p>
                <a href={`tel:${siteConfig.contact.phone}`} className="mt-2 block font-heading text-lg font-semibold hover:text-brand">
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <p className="text-xs font-semibold tracking-widest text-brand uppercase">Email</p>
                <a href={`mailto:${siteConfig.contact.email}`} className="mt-2 block font-heading text-lg font-semibold hover:text-brand">
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <p className="text-xs font-semibold tracking-widest text-brand uppercase">Office</p>
                <p className="mt-2 text-sm leading-relaxed">{siteConfig.contact.address}</p>
              </div>
              <Button href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}`} variant="whatsapp" className="w-full min-h-12">
                Chat on WhatsApp
              </Button>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}

function ContactForm() {
  return (
    <form
      className="grid gap-4 rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:grid-cols-2 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault()
        alert('Thank you! Our team will contact you shortly.')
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
        <span className="mb-1.5 block font-medium">Business Type</span>
        <select
          name="businessType"
          required
          className="min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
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
          className="min-h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 outline-none focus:border-brand/50"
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
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full min-h-12">
          Book Free Demo
        </Button>
      </div>
    </form>
  )
}
