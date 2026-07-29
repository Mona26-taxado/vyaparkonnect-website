import { siteConfig } from '@/config/site.config'
import { FadeIn, SectionHeading } from '@/components/ui/Section'
import { DynamicIcon } from '@/components/ui/DynamicIcon'

export function Industries() {
  return (
    <section id="industries" className="section-pad bg-[var(--section-alt)]">
      <div className="container-max">
        <SectionHeading
          eyebrow="Industry Solutions"
          title="Built for the way your industry communicates"
          subtitle="Industry-specific automations that feel native to your customers."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {siteConfig.industries.map((ind, i) => (
            <FadeIn key={ind.name} delay={i * 0.03}>
              <article className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-ink">
                  <DynamicIcon name={ind.icon} size={20} />
                </div>
                <h3 className="font-heading font-semibold">{ind.name}</h3>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{ind.example}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AICapabilities() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="AI Capabilities"
          title="Intelligence woven into every conversation"
          subtitle="From smart replies to sentiment — AI that works with your team, not instead of it."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.aiCapabilities.map((cap, i) => (
            <FadeIn key={cap.title} delay={i * 0.04}>
              <div className="glow-border group h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition hover:bg-brand/[0.04]">
                <DynamicIcon
                  name={cap.icon}
                  size={22}
                  className="mb-3 text-brand transition group-hover:scale-110"
                />
                <h3 className="font-heading text-base font-semibold">{cap.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{cap.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Integrations() {
  return (
    <section className="section-pad bg-[var(--section-alt)] overflow-hidden">
      <div className="container-max">
        <SectionHeading
          eyebrow="Integrations"
          title="Connects to the tools you already use"
          subtitle="CRM, sheets, payments, calendars, ERP — wired through API, webhooks and Zapier."
        />
        <div className="relative">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {siteConfig.integrations.map((item, i) => (
              <FadeIn key={item.name} delay={i * 0.04}>
                <div className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-6 transition hover:-translate-y-1 hover:border-brand/40">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-sky-500/10 text-brand">
                    <DynamicIcon name={item.icon} size={22} />
                  </div>
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Security() {
  return (
    <section id="security" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Enterprise Security"
          title="Security designed for serious businesses"
          subtitle="Protect customer data with encryption, permissions, backups and auditability."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {siteConfig.security.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.04}>
              <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-brand-light">
                  <DynamicIcon name={item.icon} size={18} />
                </div>
                <h3 className="font-heading font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
