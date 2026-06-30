'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react'
import { QuoteRequestForm } from '@/components/dashboard/ship/quote-request-form'
import { QuoteResults } from '@/components/dashboard/ship/quote-results'
import type { Quote, QuoteRequest } from '@/types'

type Step = 'form' | 'results' | 'cta'

export function MarketingRateCalculator() {
  const [step, setStep] = useState<Step>('form')
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [request, setRequest] = useState<QuoteRequest | null>(null)
  const [selected, setSelected] = useState<Quote | null>(null)

  function formatWeight(grams: number) {
    if (grams >= 1000) {
      const kg = grams / 1000
      return `${kg % 1 === 0 ? kg.toFixed(0) : kg.toFixed(1)} kg`
    }
    return `${grams} g`
  }

  return (
    <div>
      {step === 'form' && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <QuoteRequestForm
            onSuccess={(qs, req) => {
              setQuotes(qs)
              setRequest(req)
              setStep('results')
            }}
          />
        </div>
      )}

      {step === 'results' && request && (
        <QuoteResults
          quotes={quotes}
          request={request}
          onSelect={(q) => {
            setSelected(q)
            setStep('cta')
          }}
          onBack={() => setStep('form')}
        />
      )}

      {step === 'cta' && selected && request && (
        <div className="space-y-4">
          {/* Selected rate recap */}
          <div className="rounded-xl border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Your selected rate
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">
                  {selected.courier.name}{' '}
                  <span className="font-normal text-muted-foreground">· {selected.serviceType}</span>
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {request.originPincode} → {request.destinationPincode} ·{' '}
                  {formatWeight(request.weight)} ·{' '}
                  {request.paymentMode === 'cod' ? 'COD' : 'Prepaid'}
                </p>
              </div>
              <p className="font-display text-2xl font-bold text-primary">₹{selected.totalCharge}</p>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="rounded-xl border bg-primary/5 p-7 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Sparkles size={22} className="text-primary" />
              </div>
            </div>
            <h3 className="font-display text-xl font-bold text-primary">
              Interested in booking this rate?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              ShipOrbit is launching soon. Get in touch and we'll onboard you early.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Get in touch <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <button
            onClick={() => setStep('results')}
            className="flex w-full items-center justify-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={13} />
            Back to all rates
          </button>
        </div>
      )}
    </div>
  )
}
