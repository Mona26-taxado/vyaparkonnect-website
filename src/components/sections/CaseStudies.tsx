import { Star } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { Button } from '@/components/ui/Button'
import { FadeIn, SectionHeading } from '@/components/ui/Section'

export function CaseStudies() {
  return (
    <section id="stories" className="section-pad bg-[var(--section-alt)]">
      <div className="container-max">
        <SectionHeading
          eyebrow="Customer Success"
          title="Real outcomes from teams like yours"
          subtitle="See how businesses turn conversations into measurable growth."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {siteConfig.caseStudies.map((study, i) => (
            <FadeIn key={study.business} delay={i * 0.08}>
              <article className="glow-border flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7">
                <p className="text-xs font-semibold tracking-widest text-brand uppercase">
                  {study.industry}
                </p>
                <h3 className="font-display mt-2 text-xl font-bold">{study.business}</h3>
                <dl className="mt-5 flex-1 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-[var(--fg-muted)]">Challenge</dt>
                    <dd className="mt-0.5">{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--fg-muted)]">Solution</dt>
                    <dd className="mt-0.5">{study.solution}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--fg-muted)]">Results</dt>
                    <dd className="mt-0.5 font-semibold text-brand">{study.results}</dd>
                  </div>
                </dl>
                <Button variant="outline" size="sm" href="/contact" className="mt-6 self-start">
                  View Case Study
                </Button>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by growth, sales and support teams"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {siteConfig.testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.08}>
              <blockquote className="glass h-full rounded-3xl p-6">
                <div className="mb-3 flex gap-0.5 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">“{t.quote}”</p>
                <footer className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">
                    {t.avatar}
                  </span>
                  <div>
                    <cite className="not-italic font-heading text-sm font-semibold">{t.name}</cite>
                    <p className="text-xs text-[var(--fg-muted)]">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
