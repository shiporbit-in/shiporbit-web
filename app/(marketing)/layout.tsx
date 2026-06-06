import type { ReactNode } from 'react'

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <span className="font-display text-xl font-bold text-primary">ShipOrbit</span>
          {/* M2: real nav links (How it works, Pricing, Login, Sign up) */}
          <nav aria-label="Main navigation" />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © 2026 ShipOrbit. All rights reserved.
      </footer>
    </div>
  )
}
