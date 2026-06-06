'use client'

import { useState } from 'react'
import type { Quote, QuoteRequest } from '@/types'
import { QuoteRequestForm } from '@/components/dashboard/ship/quote-request-form'
import { QuoteResults } from '@/components/dashboard/ship/quote-results'

type Step = 'quote-form' | 'quote-results' | 'address-form' | 'success'

interface StepData {
  quotes?: Quote[]
  request?: QuoteRequest
  selectedQuote?: Quote
}

export default function ShipPage() {
  const [step, setStep] = useState<Step>('quote-form')
  const [data, setData] = useState<StepData>({})

  function handleQuotesReady(quotes: Quote[], request: QuoteRequest) {
    setData((d) => ({ ...d, quotes, request }))
    setStep('quote-results')
  }

  function handleQuoteSelected(quote: Quote) {
    setData((d) => ({ ...d, selectedQuote: quote }))
    setStep('address-form')
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* Page heading */}
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-primary">Book a shipment</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Compare live rates from all carriers and book in seconds.
        </p>
      </div>

      {step === 'quote-form' && (
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-5 font-semibold">Shipment details</h2>
          <QuoteRequestForm onSuccess={handleQuotesReady} />
        </div>
      )}

      {step === 'quote-results' && data.quotes && data.request && (
        <QuoteResults
          quotes={data.quotes}
          request={data.request}
          onSelect={handleQuoteSelected}
          onBack={() => setStep('quote-form')}
        />
      )}

      {/* M6-T2: address form + booking confirmation */}
      {step === 'address-form' && data.selectedQuote && (
        <div className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
          Selected:{' '}
          <span className="font-medium text-foreground">{data.selectedQuote.courier.name}</span> — ₹
          {data.selectedQuote.totalCharge}
          <br />
          <span className="text-xs">Address form coming in M6-T2</span>
        </div>
      )}
    </div>
  )
}
