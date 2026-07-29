import { Outlet } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import {
  ExitIntentPopup,
  FloatingCTAs,
  LiveActivityWidget,
} from '@/components/layout/FloatingWidgets'

export function MainLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="pb-24 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <FloatingCTAs />
      <LiveActivityWidget />
      <ExitIntentPopup />
    </>
  )
}
