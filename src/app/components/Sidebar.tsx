import { NavLink } from 'react-router-dom'
import { Shapes, Binary, Sigma, Home, GitBranch, Shuffle, ArrowRightLeft, Network, X, Target, Layers, Repeat, Route } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/sets', label: 'Set Theory', icon: Shapes },
  { to: '/logic', label: 'Logic', icon: Binary },
  { to: '/boolean', label: 'Boolean Algebra', icon: Sigma },
  { to: '/combinatorics', label: 'Combinatorics', icon: Shuffle },
  { to: '/relations', label: 'Relations', icon: Network },
  { to: '/functions', label: 'Functions', icon: ArrowRightLeft },
  { to: '/induction', label: 'Induction', icon: GitBranch },
  { to: '/pigeonhole', label: 'Pigeonhole', icon: Target },
  { to: '/inclusion-exclusion', label: 'Inclusion-Exclusion', icon: Layers },
  { to: '/recurrence', label: 'Recurrences', icon: Repeat },
  { to: '/graph-algorithms', label: 'Graph Algorithms', icon: Route },
]

interface SidebarProps {
  mobileOpen: boolean
  onMobileClose: () => void
}

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const sidebarContent = (
    <>
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <div className="flex size-8 items-center justify-center rounded-md bg-emerald-600 text-white font-bold text-sm">
          Ax
        </div>
        <span className="text-base font-semibold tracking-tight">Axiomara</span>
        <button
          onClick={onMobileClose}
          className="ml-auto size-8 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-muted lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="size-4" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onMobileClose}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'text-foreground/70 hover:bg-muted hover:text-foreground'
              )
            }
          >
            <Icon className="size-4" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
        Discrete Mathematics Lab
      </div>
    </>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-56 shrink-0 flex-col border-r border-border bg-card">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onMobileClose}
          />
          <aside className="relative flex h-full w-64 flex-col border-r border-border bg-card">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}
