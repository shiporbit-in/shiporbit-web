'use client'

import { useState } from 'react'
import { useShipmentByAwb } from '@/hooks/useShipments'
import { StatusBadge } from '@/components/shared/status-badge'
import type { ShipmentStatus } from '@/types'
import { Search, Loader2, PackageSearch } from 'lucide-react'

const eventDot: Record<ShipmentStatus, string> = {
  booked: 'bg-status-booked',
  in_transit: 'bg-status-transit',
  delivered: 'bg-status-delivered',
  rto: 'bg-status-rto',
  cancelled: 'bg-status-cancelled',
}

function fmtDateTime(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

interface Props {
  initialAwb: string
}

export function TrackingView({ initialAwb }: Props) {
  const [input, setInput] = useState(initialAwb)
  const [searchedAwb, setSearchedAwb] = useState(initialAwb)

  const { data: shipment, isLoading, isFetched } = useShipmentByAwb(searchedAwb)

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setSearchedAwb(input.trim())
  }

  return (
    <div className="space-y-8">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter AWB number…"
            className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {isLoading ? <Loader2 size={15} className="animate-spin" /> : 'Track'}
        </button>
      </form>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <Loader2 size={20} className="animate-spin" />
        </div>
      )}

      {/* Not found */}
      {!isLoading && isFetched && searchedAwb && shipment === null && (
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-card py-16 text-center">
          <PackageSearch size={32} className="text-muted-foreground/50" />
          <p className="font-medium">No shipment found</p>
          <p className="text-sm text-muted-foreground">
            Check the AWB and try again. AWBs are case-insensitive.
          </p>
        </div>
      )}

      {/* Result */}
      {!isLoading && shipment && (
        <div className="space-y-6">
          {/* Shipment summary card */}
          <div className="rounded-xl border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-muted-foreground">{shipment.awb}</p>
                <p className="mt-1 font-semibold">{shipment.courier.name}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {shipment.origin.city}
                  <span className="mx-1.5">→</span>
                  {shipment.destination.city}
                </p>
              </div>
              <StatusBadge status={shipment.status} />
            </div>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-muted-foreground">
              <span>
                Weight:{' '}
                <span className="font-medium text-foreground">
                  {shipment.weight >= 1000
                    ? `${(shipment.weight / 1000).toFixed(1)} kg`
                    : `${shipment.weight} g`}
                </span>
              </span>
              <span>
                Mode:{' '}
                <span className="font-medium uppercase text-foreground">
                  {shipment.paymentMode}
                </span>
              </span>
              <span>
                Declared:{' '}
                <span className="font-medium text-foreground">
                  ₹{shipment.declaredValue.toLocaleString('en-IN')}
                </span>
              </span>
              <span>
                Charge: <span className="font-medium text-foreground">₹{shipment.charge}</span>
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h2 className="mb-4 font-semibold">Tracking timeline</h2>
            <div className="space-y-0">
              {[...shipment.events].reverse().map((event, i, arr) => (
                <div key={`${event.timestamp}-${i}`} className="flex gap-4">
                  {/* Line + dot */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`mt-1 h-3 w-3 shrink-0 rounded-full ${eventDot[event.status]} ${i === 0 ? 'ring-2 ring-offset-2 ring-offset-background' : ''} ${i === 0 ? `ring-${eventDot[event.status].replace('bg-', '')}` : ''}`}
                    />
                    {i < arr.length - 1 && <div className="mt-1 w-0.5 flex-1 bg-border" />}
                  </div>

                  {/* Content */}
                  <div className={`pb-6 ${i === arr.length - 1 ? 'pb-0' : ''}`}>
                    <p className="text-sm font-medium">{event.description}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{event.location}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground/70">
                      {fmtDateTime(event.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Idle state — no AWB searched yet */}
      {!isLoading && !isFetched && !searchedAwb && (
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-card py-16 text-center text-muted-foreground">
          <PackageSearch size={32} className="opacity-40" />
          <p className="text-sm">Enter an AWB number above to track your shipment.</p>
        </div>
      )}
    </div>
  )
}
