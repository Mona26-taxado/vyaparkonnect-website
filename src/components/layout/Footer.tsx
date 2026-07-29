import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { Logo } from '@/components/ui/Logo'

const quickLinks = [
  { label: 'Platform', href: '/platform' },
  { label: 'AI Solutions', href: '/ai-solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--section-alt)]">
      <div className="container-max section-pad !pb-12">
        <div className="mb-10 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Link to="/" className="mb-4 inline-block" aria-label={siteConfig.businessName}>
              <Logo height={56} className="max-w-[220px]" />
            </Link>
            <p className="mb-6 max-w-sm text-sm text-[var(--fg-muted)]">
              AI-powered WhatsApp Business API, automation, CRM and customer engagement — built for
              modern teams.
            </p>
            <div className="space-y-2 text-sm text-[var(--fg-muted)]">
              <p className="font-medium text-[var(--fg)]">{siteConfig.contact.companyLegalName}</p>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-2 hover:text-brand"
              >
                <Phone size={14} /> {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 hover:text-brand"
              >
                <Mail size={14} /> {siteConfig.contact.email}
              </a>
              <p className="flex items-start gap-2 break-words">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span className="min-w-0">{siteConfig.contact.address}</span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-[var(--fg-muted)] transition hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-8 text-center text-sm text-[var(--fg-muted)] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
          </p>
          <p className="max-w-xs sm:max-w-none sm:text-right">
            Product of {siteConfig.contact.companyLegalName}
          </p>
        </div>
      </div>
    </footer>
  )
}
