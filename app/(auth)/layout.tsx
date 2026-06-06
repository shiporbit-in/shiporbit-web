import type { ReactNode } from 'react'
import Link from 'next/link'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/50 p-4">
      <Link href="/" className="mb-8 font-display text-2xl font-bold text-primary">
        ShipOrbit
      </Link>
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}
