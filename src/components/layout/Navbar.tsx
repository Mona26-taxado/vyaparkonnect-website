import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-brand/10 text-brand'
        : 'text-[var(--fg-muted)] hover:bg-[var(--fg)]/5 hover:text-[var(--fg)]'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'glass border-b border-[var(--border)] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max flex h-14 items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <Link to="/" className="flex min-w-0 shrink items-center" aria-label={siteConfig.businessName}>
          <Logo height={36} className="max-w-[150px] sm:max-w-[200px] sm:h-11 lg:max-w-[240px]" />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {siteConfig.navigation.map((item) => (
            <NavLink key={item.href} to={item.href} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Button
            variant="ghost"
            size="sm"
            href={siteConfig.urls.login}
            className="hidden sm:inline-flex"
          >
            Login
          </Button>
          <Button variant="outline" size="sm" href={siteConfig.urls.demo} className="hidden lg:inline-flex">
            Book Demo
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-[var(--border)] lg:hidden">
          <div className="container-max flex flex-col gap-1 px-4 py-4 pb-8">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3.5 text-base font-medium ${
                    isActive ? 'bg-brand/10 text-brand' : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[var(--border)] pt-3">
              <Button href={siteConfig.urls.login} variant="secondary" className="w-full min-h-12">
                Login
              </Button>
              <Button href={siteConfig.urls.demo} variant="outline" className="w-full min-h-12">
                Book Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
