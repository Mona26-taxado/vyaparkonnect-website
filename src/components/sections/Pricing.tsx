import { Check } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { Button } from '@/components/ui/Button'
import { FadeIn, SectionHeading } from '@/components/ui/Section'

export function Pricing() {
  const { pricing } = siteConfig

  return (
    <section id="pricing" className="section-pad bg-[var(--section-alt)]">
      <div className="container-max">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple plans that scale with you"
          subtitle="Start free, upgrade when you’re ready. Transparent platform pricing."
        />
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {pricing.plans.map((plan, i) => (
            <FadeIn key={plan.id} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-6 sm:p-7 ${
                  plan.highlighted
                    ? 'glow-border border-brand/50 bg-[var(--bg-elevated)] shadow-xl shadow-brand/10 lg:scale-[1.02]'
                    : 'border-[var(--border)] bg-[var(--bg-elevated)]'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">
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
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check size={16} className="mt-0.5 shrink-0 text-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  href={plan.id === 'enterprise' ? '/contact' : siteConfig.urls.trial}
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  className="mt-8 w-full"
                >
                  {plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </div>
            </FadeIn>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-[var(--fg-muted)]">
          {pricing.disclaimer}
        </p>
      </div>
    </section>
  )
}

export function ComparisonTable() {
  const { comparison } = siteConfig

  return (
    <section className="section-pad">
      <div className="container-max">
        <SectionHeading title={comparison.heading} subtitle="See exactly what’s included in each plan." />
        <FadeIn>
          <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[var(--section-alt)]">
                <tr>
                  <th className="px-5 py-4 font-heading font-semibold">Feature</th>
                  <th className="px-5 py-4 font-heading font-semibold">Starter</th>
                  <th className="px-5 py-4 font-heading font-semibold text-brand">Business</th>
                  <th className="px-5 py-4 font-heading font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr key={row.feature} className="border-t border-[var(--border)]">
                    <td className="px-5 py-3.5 font-medium">{row.feature}</td>
                    <td className="px-5 py-3.5 text-[var(--fg-muted)]">{row.starter}</td>
                    <td className="px-5 py-3.5 font-medium">{row.business}</td>
                    <td className="px-5 py-3.5 text-[var(--fg-muted)]">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
