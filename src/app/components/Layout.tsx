import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from './Sidebar'
import ThemeToggle from './ThemeToggle'
import InstallPrompt from './InstallPrompt'

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted"
              aria-label="Open menu"
            >
              <Menu className="size-4" />
            </button>
            <div className="flex size-8 items-center justify-center rounded-md bg-emerald-600 text-white font-bold text-sm">
              Ax
            </div>
          </div>
          <div className="flex items-center justify-end mb-2 lg:mb-4">
            <ThemeToggle />
          </div>
          <Outlet />
        </div>
      </main>
      <InstallPrompt />
    </div>
  )
}
