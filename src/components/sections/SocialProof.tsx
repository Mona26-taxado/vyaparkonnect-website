import { siteConfig } from '@/config/site.config'
import { FadeIn } from '@/components/ui/Section'
import { useCountUp, useInView } from '@/hooks/useInView'

function Stat({
  value,
  suffix,
  label,
  decimals = 0,
  active,
}: {
  value: number
  suffix: string
  label: string
  decimals?: number
  active: boolean
}) {
  const n = useCountUp(value, active, 1600, decimals)
  return (
    <div className="text-center">
      <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
        {decimals > 0 ? n.toFixed(decimals) : n.toLocaleString()}
        <span className="text-brand">{suffix}</span>
      </p>
      <p className="mt-1 text-xs text-[var(--fg-muted)] sm:text-sm">{label}</p>
    </div>
  )
}

export function SocialProof() {
  const { socialProof } = siteConfig
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section className="border-y border-[var(--border)] bg-[var(--section-alt)]">
      <div className="container-max section-pad !py-12 sm:!py-16">
        <FadeIn>
          <p className="mb-6 text-center text-xs font-semibold tracking-widest text-[var(--fg-muted)] uppercase sm:mb-8 sm:text-sm">
            {socialProof.heading}
          </p>
        </FadeIn>
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3 sm:mb-14 sm:gap-4 md:gap-6">
          {socialProof.logos.map((logo, i) => (
            <FadeIn key={logo.name} delay={i * 0.05}>
              <div className="flex h-12 w-[7.5rem] items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-2 sm:h-14 sm:w-32 sm:px-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/15 text-[10px] font-bold text-brand sm:h-8 sm:w-8 sm:text-xs">
                  {logo.initials}
                </span>
                <span className="truncate text-xs font-semibold text-[var(--fg-muted)] sm:text-sm">
                  {logo.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
        <div ref={ref} className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-3 lg:grid-cols-5">
          {socialProof.stats.map((stat) => (
            <Stat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              decimals={'decimals' in stat ? (stat.decimals as number) : 0}
              active={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
