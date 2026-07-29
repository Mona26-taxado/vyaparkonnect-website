import { siteConfig } from '@/config/site.config'

export function applyBrandColours() {
  const root = document.documentElement
  root.style.setProperty('--color-brand', siteConfig.colours.primary)
  root.style.setProperty('--color-brand-dark', siteConfig.colours.primaryDark)
  root.style.setProperty('--color-brand-light', siteConfig.colours.accent)
  root.style.setProperty('--color-accent', siteConfig.colours.secondary)
}

export function applySeo() {
  const { seo, businessName } = siteConfig
  document.title = seo.title
  setMeta('description', seo.description)
  setMeta('keywords', seo.keywords)
  setMeta('og:title', seo.title, 'property')
  setMeta('og:description', seo.description, 'property')
  setMeta('og:image', seo.ogImage, 'property')
  setMeta('og:site_name', businessName, 'property')
  setMeta('twitter:card', 'summary_large_image')
  setMeta('twitter:title', seo.title)
  setMeta('twitter:description', seo.description)
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function whatsappLink(message?: string) {
  const phone = siteConfig.contact.whatsapp.replace(/\D/g, '')
  const text = encodeURIComponent(
    message ?? `Hi ${siteConfig.businessName}, I'd like to learn more about your platform.`
  )
  return `https://wa.me/${phone}?text=${text}`
}
