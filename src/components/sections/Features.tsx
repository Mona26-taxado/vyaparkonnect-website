import { siteConfig } from '@/config/site.config'
import { FadeIn, SectionHeading } from '@/components/ui/Section'
import { DynamicIcon } from '@/components/ui/DynamicIcon'

export function Features() {
  const { features } = siteConfig
  const visible = features.items.filter((f) => f.visible)

  return (
    <section id="features" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Why This Platform"
          title={features.heading}
          subtitle={features.subheading}
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {visible.map((feature, i) => (
            <FadeIn key={feature.id} delay={i * 0.04}>
              <article className="group glow-border h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:scale-110 group-hover:bg-brand group-hover:text-ink">
                  <DynamicIcon name={feature.icon} size={22} />
                </div>
                <h3 className="font-heading text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {feature.description}
                </p>
                <a
                  href="/platform"
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand opacity-80 transition group-hover:opacity-100"
                >
                  Learn More →
                </a>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
