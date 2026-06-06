'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Menu,
  X,
  LayoutDashboard,
  PackagePlus,
  Package,
  MapPin,
  Wallet,
  Settings,
  LogOut,
} from 'lucide-react'
import { logout } from '@/lib/api/auth'
import { mockUser } from '@/lib/mock-data'
import { ThemeToggle } from '@/components/shared/theme-toggle'

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/ship', label: 'Ship', icon: PackagePlus },
  { href: '/shipments', label: 'Shipments', icon: Package },
  { href: '/tracking', label: 'Tracking', icon: MapPin },
  { href: '/wallet', label: 'Wallet', icon: Wallet },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function MobileHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await logout()
    router.push('/login')
  }

  return (
    <>
      <header className="flex h-14 items-center justify-between border-b bg-card px-4">
        <Link href="/dashboard" className="font-display text-lg font-bold text-primary">
          ShipOrbit
        </Link>
        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Drawer */}
      {open && (
        <div className="absolute inset-x-0 top-14 z-40 border-b bg-card shadow-lg">
          <nav aria-label="Mobile navigation" className="space-y-1 px-3 py-3">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon size={18} />
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="border-t px-3 py-3">
            <div className="mb-3">
              <ThemeToggle />
            </div>
            <div className="mb-2 flex items-center gap-3 px-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                {mockUser.name[0]}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{mockUser.name}</p>
                <p className="truncate text-xs text-muted-foreground">{mockUser.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </>
  )
}
