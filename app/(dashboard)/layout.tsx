import type { ReactNode } from 'react'
import { SidebarNav } from '@/components/dashboard/sidebar-nav'
import { MobileHeader } from '@/components/dashboard/mobile-header'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r bg-card md:flex">
        <SidebarNav />
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Mobile header + drawer */}
        <div className="relative md:hidden">
          <MobileHeader />
        </div>

        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}
