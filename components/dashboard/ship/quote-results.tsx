'use client'

import { useState } from 'react'
import type { Quote, QuoteRequest } from '@/types'
import { Clock, ArrowLeft, Star, Sparkles, Zap, TrendingDown } from 'lucide-react'

type SortKey = 'price' | 'speed'

interface Props {
  quotes: Quote[]
  request: QuoteRequest
  onSelect: (quote: Quote) => void
  onBack: () => void
}

function estimatedDeliveryDate(businessDays: number): string {
  const date = new Date()
  let remaining = businessDays
  while (remaining > 0) {
    date.setDate(date.getDate() + 1)
    const day = date.getDay()
    if (day !== 0 && day !== 6) remaining--
  }
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

function formatWeight(grams: number) {
  if (grams >= 1000) {
    const kg = grams / 1000
    return `${kg % 1 === 0 ? kg.toFixed(0) : kg.toFixed(1)} kg`
  }
  return `${grams} g`
}

export function QuoteResults({ quotes, request, onSelect, onBack }: Props) {
  const [sortBy, setSortBy] = useState<SortKey>('price')

  const maxPrice = Math.max(...quotes.map((q) => q.totalCharge))
  const minPrice = Math.min(...quotes.map((q) => q.totalCharge))
  const maxDays = Math.max(...quotes.map((q) => q.estimatedDays))
  const minDays = Math.min(...quotes.map((q) => q.estimatedDays))
  const savings = maxPrice - minPrice

  function valueScore(q: Quote) {
    const priceNorm =
      maxPrice === minPrice ? 0 : (q.totalCharge - minPrice) / (maxPrice - minPrice)
    const daysNorm = maxDays === minDays ? 0 : (q.estimatedDays - minDays) / (maxDays - minDays)
    return priceNorm * 0.6 + daysNorm * 0.4
  }

  function priceBarPct(price: number) {
    if (maxPrice === minPrice) return 60
    return Math.round(15 + ((price - minPrice) / (maxPrice - minPrice)) * 85)
  }

  const cheapestId = [...quotes].sort((a, b) => a.totalCharge - b.totalCharge)[0]?.id
  const fastestId = [...quotes].sort((a, b) => a.estimatedDays - b.estimatedDays)[0]?.id
  const bestValueId = [...quotes].sort((a, b) => valueScore(a) - valueScore(b))[0]?.id

  const sorted = [...quotes].sort((a, b) =>
    sortBy === 'price' ? a.totalCharge - b.totalCharge : a.estimatedDays - b.estimatedDays,
  )

  return (
    <div className="space-y-4">

      {/* ── Summary bar ───────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <span className="font-mono font-semibold text-primary">{request.originPincode}</span>
          <span className="text-muted-foreground">→</span>
          <span className="font-mono font-semibold text-primary">{request.destinationPincode}</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{formatWeight(request.weight)}</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">
            ₹{request.declaredValue.toLocaleString('en-IN')}
          </span>
          <span className="text-muted-foreground">·</span>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium uppercase">
            {request.paymentMode}
          </span>
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-accent hover:underline"
        >
          <ArrowLeft size={13} />
          Edit
        </button>
      </div>

      {/* ── Savings callout ───────────────────────────────────────── */}
      {savings > 0 && (
        <div className="flex items-start gap-2.5 rounded-xl border border-status-delivered/30 bg-status-delivered/5 px-4 py-3 text-sm">
          <TrendingDown size={15} className="mt-0.5 shrink-0 text-status-delivered" />
          <span className="text-muted-foreground">
            Rates span{' '}
            <span className="font-semibold text-status-delivered">₹{savings}</span> — all couriers
            shown so you can choose price, speed, or both.
          </span>
        </div>
      )}

      {/* ── Controls ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{quotes.length}</span> couriers found
        </p>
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
      </div>

      {/* ── Quote cards ───────────────────────────────────────────── */}
      <div className="space-y-3">
        {sorted.map((q, i) => {
          const isCheapest = q.id === cheapestId
          const isFastest = q.id === fastestId
          const isBestValue = q.id === bestValueId
          const deliveryDate = estimatedDeliveryDate(q.estimatedDays)
          const barPct = priceBarPct(q.totalCharge)
          const savedVsMax = maxPrice - q.totalCharge

          return (
            <div
              key={q.id}
              style={{ animationDelay: `${i * 65}ms` }}
              className="[animation:fade-slide-up_0.35s_ease_both] overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md"
            >
              {/* Recommended banner */}
              {isBestValue && (
                <div className="flex items-center gap-2 bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground">
                  <Sparkles size={12} />
                  ShipOrbit Recommends · Best price-to-speed ratio
                </div>
              )}

              <div className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

                  {/* Left: courier details */}
                  <div className="min-w-0 flex-1 space-y-3">
                    {/* Name + rating */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{q.courier.name}</span>
                      <span className="text-xs text-muted-foreground">{q.serviceType}</span>
                      <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
                        <Star size={11} className="fill-status-transit text-status-transit" />
                        {q.courier.rating}
                      </span>
                    </div>

                    {/* Badges */}
                    {(isCheapest || isFastest) && (
                      <div className="flex flex-wrap gap-1.5">
                        {isCheapest && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-status-delivered/10 px-2 py-0.5 text-xs font-medium text-status-delivered">
                            <TrendingDown size={10} />
                            Cheapest
                          </span>
                        )}
                        {isFastest && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-status-booked/10 px-2 py-0.5 text-xs font-medium text-status-booked">
                            <Zap size={10} />
                            Fastest
                          </span>
                        )}
                      </div>
                    )}

                    {/* Delivery estimate */}
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock size={13} />
                      <span>
                        Est. delivery by{' '}
                        <span className="font-medium text-foreground">{deliveryDate}</span>
                      </span>
                      <span className="text-xs">
                        ({q.estimatedDays === 1 ? '1 day' : `${q.estimatedDays} days`})
                      </span>
                    </div>

                    {/* Price bar */}
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary/60 transition-all duration-700"
                          style={{ width: `${barPct}%` }}
                        />
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                        <span>Base ₹{q.baseRate}</span>
                        <span>Fuel ₹{q.fuelSurcharge}</span>
                        {q.codCharge > 0 && <span>COD ₹{q.codCharge}</span>}
                      </div>
                    </div>
                  </div>

                  {/* Right: price + CTA */}
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-start">
                    <div className="text-right">
                      <p className="font-display text-2xl font-bold text-primary">
                        ₹{q.totalCharge}
                      </p>
                      {savedVsMax > 0 && (
                        <p className="mt-0.5 text-xs text-status-delivered">
                          ₹{savedVsMax} cheaper than highest
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => onSelect(q)}
                      aria-label={`Book ${q.courier.name} ${q.serviceType}`}
                      className="shrink-0 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Book this
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
