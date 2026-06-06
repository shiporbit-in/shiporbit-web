import type { ReactNode } from 'react'
import Link from 'next/link'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 flex-col border-r bg-card md:flex">
        <div className="border-b px-6 py-5">
          <Link href="/" className="font-display text-lg font-bold text-primary">
            ShipOrbit
          </Link>
        </div>
        {/* M5: real sidebar nav (Dashboard, Ship, Shipments, Tracking, Wallet, Settings) */}
        <nav aria-label="Sidebar navigation" className="flex-1 px-4 py-4" />
      </aside>

      <div className="flex flex-1 flex-col">
        {/* M5: top bar (mobile menu toggle, user menu) */}
        <header className="flex h-14 items-center border-b px-6 md:hidden">
          <span className="font-display font-bold text-primary">ShipOrbit</span>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}
