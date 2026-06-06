import type { Metadata } from 'next'
import Link from 'next/link'
import { PackagePlus } from 'lucide-react'
import { ShipmentsList } from '@/components/dashboard/shipments/shipments-list'

export const metadata: Metadata = {
  title: 'Shipments — ShipOrbit',
}

export default function ShipmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">Shipments</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">All your bookings in one place.</p>
        </div>
        <Link
          href="/ship"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <PackagePlus size={15} />
          New shipment
        </Link>
      </div>

      <ShipmentsList />
    </div>
  )
}
