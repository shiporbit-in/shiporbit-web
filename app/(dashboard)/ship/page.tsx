'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import type { Quote, QuoteRequest, Shipment } from '@/types'
import { QuoteRequestForm } from '@/components/dashboard/ship/quote-request-form'
import { QuoteResults } from '@/components/dashboard/ship/quote-results'
import { AddressBookingForm } from '@/components/dashboard/ship/address-booking-form'
import { BookingSuccess } from '@/components/dashboard/ship/booking-success'

type Step = 'quote-form' | 'quote-results' | 'address-form' | 'success'

const STEPS: { id: Step; label: string }[] = [
  { id: 'quote-form', label: 'Details' },
  { id: 'quote-results', label: 'Compare' },
  { id: 'address-form', label: 'Book' },
  { id: 'success', label: 'Done' },
]

function ShipStepper({ step }: { step: Step }) {
  const currentIdx = STEPS.findIndex((s) => s.id === step)
  return (
    <div className="mb-8 flex items-center">
      {STEPS.map(({ id, label }, i) => (
        <div key={id} className="flex flex-1 items-center">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                i < currentIdx
                  ? 'bg-primary text-primary-foreground'
                  : i === currentIdx
                    ? 'border-2 border-primary bg-primary/10 text-primary'
                    : 'border-2 border-border text-muted-foreground/40'
              }`}
            >
              {i < currentIdx ? <Check size={14} /> : <span>{i + 1}</span>}
            </div>
            <span
              className={`mt-1.5 hidden text-xs font-medium sm:block ${
                i === currentIdx
                  ? 'text-primary'
                  : i < currentIdx
                    ? 'text-muted-foreground'
                    : 'text-muted-foreground/40'
              }`}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className={`mx-2 mb-5 h-0.5 flex-1 transition-all duration-500 ${
                i < currentIdx ? 'bg-primary' : 'bg-border'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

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
        <>
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-primary">Book a shipment</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Compare live rates from all carriers and book in seconds.
            </p>
          </div>
          <ShipStepper step={step} />
        </>
      )}

      {step === 'quote-form' && (
        <div className="rounded-xl border bg-card p-6">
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
