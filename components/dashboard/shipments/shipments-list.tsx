'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useShipments, useCancelShipment } from '@/hooks/useShipments'
import { StatusBadge } from '@/components/shared/status-badge'
import type { ShipmentStatus } from '@/types'
import { PackagePlus, Loader2 } from 'lucide-react'

type Filter = ShipmentStatus | 'all'

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'booked', label: 'Booked' },
  { value: 'in_transit', label: 'In Transit' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'rto', label: 'RTO' },
  { value: 'cancelled', label: 'Cancelled' },
]

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function ShipmentsList() {
  const [filter, setFilter] = useState<Filter>('all')
  const [cancelling, setCancelling] = useState<string | null>(null)

  const { data: shipments, isLoading, isError } = useShipments()
  const { mutate: cancel } = useCancelShipment()

  const visible =
    filter === 'all' ? (shipments ?? []) : (shipments ?? []).filter((s) => s.status === filter)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        <Loader2 size={20} className="animate-spin" />
      </div>
    )
  }

  if (isError) {
    return (
      <p className="rounded-xl border bg-card p-8 text-center text-sm text-destructive">
        Failed to load shipments. Please refresh.
      </p>
    )
  }

  return (
    <div className="space-y-5">
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {filters.map(({ value, label }) => {
          const count =
            value === 'all'
              ? (shipments?.length ?? 0)
              : (shipments?.filter((s) => s.status === value).length ?? 0)
          return (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                filter === value
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              {label}
              {count > 0 && (
                <span className={`ml-1.5 ${filter === value ? 'opacity-70' : 'opacity-50'}`}>
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Empty state */}
      {visible.length === 0 && (
        <div className="rounded-xl border bg-card p-10 text-center">
          <p className="text-sm text-muted-foreground">
            {filter === 'all' ? 'No shipments yet.' : `No ${filter.replace('_', ' ')} shipments.`}
          </p>
          {filter === 'all' && (
            <Link
              href="/ship"
              className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <PackagePlus size={15} />
              Book your first shipment
            </Link>
          )}
        </div>
      )}

      {/* Table */}
      {visible.length > 0 && (
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/40">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">AWB</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Courier</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Route</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Mode</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Charge</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {visible.map((s) => (
                  <tr key={s.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3 font-mono text-xs">{s.awb}</td>
                    <td className="px-4 py-3">{s.courier.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {s.origin.city}
                      <span className="mx-1">→</span>
                      {s.destination.city}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="px-4 py-3 text-xs uppercase text-muted-foreground">
                      {s.paymentMode}
                    </td>
                    <td className="px-4 py-3 text-right">₹{s.charge}</td>
                    <td className="px-4 py-3 text-right text-muted-foreground">
                      {fmtDate(s.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          href={`/tracking?awb=${s.awb}`}
                          className="text-xs text-accent hover:underline"
                        >
                          Track
                        </Link>
                        {s.status === 'booked' &&
                          (cancelling === s.id ? (
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Loader2 size={11} className="animate-spin" />
                              Cancelling…
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                setCancelling(s.id)
                                cancel(s.id, { onSettled: () => setCancelling(null) })
                              }}
                              className="text-xs text-destructive hover:underline"
                            >
                              Cancel
                            </button>
                          ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
