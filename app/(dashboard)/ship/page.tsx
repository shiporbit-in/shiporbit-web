'use client'

import { useState } from 'react'
import type { Quote, QuoteRequest, Shipment } from '@/types'
import { QuoteRequestForm } from '@/components/dashboard/ship/quote-request-form'
import { QuoteResults } from '@/components/dashboard/ship/quote-results'
import { AddressBookingForm } from '@/components/dashboard/ship/address-booking-form'
import { BookingSuccess } from '@/components/dashboard/ship/booking-success'

type Step = 'quote-form' | 'quote-results' | 'address-form' | 'success'

interface StepData {
  quotes?: Quote[]
  request?: QuoteRequest
  selectedQuote?: Quote
  shipment?: Shipment
}

export default function ShipPage() {
  const [step, setStep] = useState<Step>('quote-form')
  const [data, setData] = useState<StepData>({})

  function reset() {
    setStep('quote-form')
    setData({})
  }

  return (
    <div className="mx-auto max-w-2xl">
      {step !== 'success' && (
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-primary">Book a shipment</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Compare live rates from all carriers and book in seconds.
          </p>
        </div>
      )}

      {step === 'quote-form' && (
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-5 font-semibold">Shipment details</h2>
          <QuoteRequestForm
            onSuccess={(quotes, request) => {
              setData((d) => ({ ...d, quotes, request }))
              setStep('quote-results')
            }}
          />
        </div>
      )}

      {step === 'quote-results' && data.quotes && data.request && (
        <QuoteResults
          quotes={data.quotes}
          request={data.request}
          onSelect={(quote) => {
            setData((d) => ({ ...d, selectedQuote: quote }))
            setStep('address-form')
          }}
          onBack={() => setStep('quote-form')}
        />
      )}

      {step === 'address-form' && data.selectedQuote && data.request && (
        <AddressBookingForm
          quote={data.selectedQuote}
          request={data.request}
          onSuccess={(shipment) => {
            setData((d) => ({ ...d, shipment }))
            setStep('success')
          }}
          onBack={() => setStep('quote-results')}
        />
      )}

      {step === 'success' && data.shipment && (
        <BookingSuccess shipment={data.shipment} onBookAnother={reset} />
      )}
    </div>
  )
}
