import { siteConfig } from '@/config/site.config'

type Props = {
  className?: string
  height?: number
}

export function Logo({ className = '', height = 48 }: Props) {
  const { logo, businessName } = siteConfig

  return (
    <img
      src={logo.src}
      alt={logo.alt || businessName}
      height={height}
      width={height}
      decoding="async"
      className={`h-auto w-auto max-h-full object-contain object-left ${className}`}
      style={{ maxHeight: height, maxWidth: height }}
    />
  )
}
