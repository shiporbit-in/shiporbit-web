'use client'

import { useState } from 'react'
import type { Quote, QuoteRequest } from '@/types'
import { Clock, ArrowLeft, Star } from 'lucide-react'

type SortKey = 'price' | 'speed'

interface Props {
  quotes: Quote[]
  request: QuoteRequest
  onSelect: (quote: Quote) => void
  onBack: () => void
}

export function QuoteResults({ quotes, request, onSelect, onBack }: Props) {
  const [sortBy, setSortBy] = useState<SortKey>('price')

  const sorted = [...quotes].sort((a, b) =>
    sortBy === 'price' ? a.totalCharge - b.totalCharge : a.estimatedDays - b.estimatedDays,
  )

  const cheapestId = [...quotes].sort((a, b) => a.totalCharge - b.totalCharge)[0]?.id
  const fastestId = [...quotes].sort((a, b) => a.estimatedDays - b.estimatedDays)[0]?.id

  return (
    <div className="space-y-5">
      {/* Summary bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{request.originPincode}</span>
          {' → '}
          <span className="font-medium text-foreground">{request.destinationPincode}</span>
          {' · '}
          {request.weight}g · ₹{request.declaredValue.toLocaleString('en-IN')} ·{' '}
          {request.paymentMode === 'cod' ? 'COD' : 'Prepaid'}
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-accent hover:underline"
        >
          <ArrowLeft size={14} />
          Edit details
        </button>
      </div>

      {/* Sort toggle */}
      <div className="flex gap-2">
        {(
          [
            { key: 'price', label: 'Cheapest first' },
            { key: 'speed', label: 'Fastest first' },
          ] as const
        ).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setSortBy(key)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              sortBy === key
                ? 'border-primary bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Quote cards */}
      <div className="space-y-3">
        {sorted.map((q) => {
          const isCheapest = q.id === cheapestId
          const isFastest = q.id === fastestId
          return (
            <div
              key={q.id}
              className="flex flex-col gap-4 rounded-xl border bg-card p-5 sm:flex-row sm:items-center"
            >
              {/* Courier info */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{q.courier.name}</span>
                  <span className="text-xs text-muted-foreground">{q.serviceType}</span>
                  <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                    <Star size={11} className="fill-status-transit text-status-transit" />
                    {q.courier.rating}
                  </span>
                  {isCheapest && (
                    <span className="rounded-full bg-status-delivered/10 px-2 py-0.5 text-xs font-medium text-status-delivered">
                      Cheapest
                    </span>
                  )}
                  {isFastest && (
                    <span className="rounded-full bg-status-booked/10 px-2 py-0.5 text-xs font-medium text-status-booked">
                      Fastest
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock size={13} />
                  {q.estimatedDays === 1 ? 'By tomorrow' : `${q.estimatedDays} business days`}
                </div>
                {/* Price breakdown */}
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-muted-foreground">
                  <span>Base ₹{q.baseRate}</span>
                  <span>Fuel ₹{q.fuelSurcharge}</span>
                  {q.codCharge > 0 && <span>COD ₹{q.codCharge}</span>}
                </div>
              </div>

              {/* Price + CTA */}
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <p className="font-display text-xl font-bold text-primary">₹{q.totalCharge}</p>
                <button
                  onClick={() => onSelect(q)}
                  className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Select
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
