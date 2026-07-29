import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { FadeIn, SectionHeading } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { siteConfig } from '@/config/site.config'

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.businessName}`
    return () => {
      document.title = siteConfig.seo.title
    }
  }, [title])
}

export function PageBreadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-[var(--fg-muted)]">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li className="font-medium text-[var(--fg)]">{current}</li>
      </ol>
    </nav>
  )
}

export function FeatureGrid({
  items,
}: {
  items: { title: string; description: string; icon: string }[]
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <FadeIn key={item.title} delay={i * 0.04}>
          <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <DynamicIcon name={item.icon} size={20} />
            </div>
            <h3 className="font-heading font-semibold">{item.title}</h3>
            <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{item.description}</p>
          </article>
        </FadeIn>
      ))}
    </div>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm sm:text-base">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
            <Check size={14} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export function PageCTA({
  title,
  subtitle,
  primary = 'Book Demo',
  secondary = 'Contact Us',
}: {
  title: string
  subtitle: string
  primary?: string
  secondary?: string
}) {
  return (
    <section className="section-pad">
      <div className="container-max">
        <div className="rounded-3xl bg-ink px-6 py-10 text-center text-white sm:px-10 sm:py-14">
          <h2 className="font-display text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">{subtitle}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={siteConfig.urls.demo} size="lg" className="min-h-12">
              {primary} <ArrowRight size={18} />
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="min-h-12 border-white/20 text-white hover:bg-white/10"
            >
              {secondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContentSection({
  eyebrow,
  title,
  subtitle,
  children,
  alt = false,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  children: ReactNode
  alt?: boolean
}) {
  return (
    <section className={`section-pad ${alt ? 'bg-[var(--section-alt)]' : ''}`}>
      <div className="container-max">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {children}
      </div>
    </section>
  )
}
