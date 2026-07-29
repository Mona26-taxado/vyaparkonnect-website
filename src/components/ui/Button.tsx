import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'whatsapp'
type Size = 'sm' | 'md' | 'lg'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  href?: string
  children: ReactNode
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 font-heading font-semibold rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary:
    'bg-brand text-white shadow-[0_0_0_1px_rgba(34,197,94,0.3),0_8px_24px_-8px_rgba(34,197,94,0.55)] hover:bg-brand-light hover:text-ink hover:shadow-[0_0_0_1px_rgba(74,222,128,0.4),0_12px_32px_-8px_rgba(34,197,94,0.65)] hover:-translate-y-0.5',
  secondary:
    'bg-[var(--bg-elevated)] text-[var(--fg)] border border-[var(--border)] hover:border-brand/40 hover:-translate-y-0.5',
  ghost: 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)]/5',
  outline:
    'border border-brand/40 text-brand hover:bg-brand/10 hover:border-brand',
  whatsapp:
    'bg-[#25D366] text-white hover:bg-[#1ebe57] shadow-[0_8px_24px_-8px_rgba(37,211,102,0.55)]',
}

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  ...props
}: Props) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const external = href?.startsWith('http')

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
