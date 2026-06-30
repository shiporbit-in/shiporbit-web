import Link from 'next/link'
import type { Shipment } from '@/types'
import { CheckCircle2, Package } from 'lucide-react'

interface Props {
  shipment: Shipment
  onBookAnother: () => void
}

export function BookingSuccess({ shipment, onBookAnother }: Props) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-xl border bg-card p-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-status-delivered/10">
        <CheckCircle2 size={32} className="text-status-delivered" />
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-primary">Shipment booked!</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {shipment.courier.name} will pick up your parcel from {shipment.origin.city}.
        </p>
      </div>

      {/* AWB */}
      <div className="w-full rounded-lg border bg-muted/50 px-5 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          AWB number
        </p>
        <p className="mt-1 font-mono text-2xl font-bold tracking-widest text-primary">
          {shipment.awb}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">Save this to track your shipment.</p>
      </div>

      {/* Details */}
      <div className="flex w-full flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
        <span>
          <span className="font-medium text-foreground">{shipment.origin.city}</span>
          {' → '}
          <span className="font-medium text-foreground">{shipment.destination.city}</span>
        </span>
        <span>
          {shipment.courier.name} · {shipment.paymentMode.toUpperCase()}
        </span>
        <span className="font-medium text-foreground">₹{shipment.charge}</span>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/shipments"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Package size={15} />
          View shipments
        </Link>
        <button
          onClick={onBookAnother}
          className="inline-flex items-center rounded-md border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
        >
          Book another
        </button>
      </div>
    </div>
  )
}
