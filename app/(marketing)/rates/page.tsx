import type { Metadata } from 'next'
import { MarketingRateCalculator } from '@/components/marketing/rate-calculator'

export const metadata: Metadata = {
  title: 'Compare Shipping Rates — ShipOrbit',
  description:
    'Instantly compare courier rates from DTDC, Delhivery, Blue Dart, XpressBees and more. Fuel surcharges and COD charges shown upfront — no hidden fees.',
}

export default function RatesPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      {/* Header */}
      <div className="mb-10 text-center">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Free to try · No account needed
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
          Compare shipping rates
        </h1>
        <p className="mt-4 max-w-md mx-auto text-muted-foreground">
          Enter your shipment details and see live rates from all major couriers — fuel surcharges
          and COD charges included upfront.
        </p>
      </div>

      <MarketingRateCalculator />
    </div>
  )
}
