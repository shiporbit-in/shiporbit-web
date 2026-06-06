import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, UserCheck, PackageSearch, BarChart3, Printer, Radio } from 'lucide-react'

export const metadata: Metadata = {
  title: 'How it works — ShipOrbit',
  description:
    'From account setup to delivered parcel — learn how ShipOrbit makes shipping simpler for Indian D2C sellers.',
}

const steps = [
  {
    number: '01',
    icon: UserCheck,
    title: 'Create your account',
    description:
      'Sign up in minutes. Complete a simple KYC (PAN or GST) and add funds to your ShipOrbit wallet. No sales minimums, no lock-ins.',
    details: [
      'Email + mobile verification',
      'PAN or GSTIN for KYC',
      'Wallet top-up via UPI, net banking, or card',
      'Optional: connect your Shopify or WooCommerce store for auto-import',
    ],
  },
  {
    number: '02',
    icon: PackageSearch,
    title: 'Enter shipment details',
    description:
      'Tell us where the package is going, how much it weighs, and its declared value. Save addresses for repeat customers.',
    details: [
      'Origin and destination pin codes',
      'Dead weight and volumetric weight',
      'Declared value for insurance',
      'Prepaid or Cash on Delivery',
    ],
  },
  {
    number: '03',
    icon: BarChart3,
    title: 'Compare live rates',
    description:
      'We fetch real-time rates from every integrated courier and show them side-by-side — including fuel surcharges and COD charges, so there are no surprises at billing.',
    details: [
      'Rates from DTDC, Delhivery, Blue Dart, XpressBees & Ecom Express',
      'Fuel surcharges and handling fees shown upfront',
      'Sort by price, speed, or courier rating',
      'Estimated delivery dates for each option',
    ],
  },
  {
    number: '04',
    icon: Printer,
    title: 'Book & print your label',
    description:
      'Select the courier that fits your needs, confirm the booking, and download a print-ready shipping label instantly. Schedule a pickup or drop the parcel at the nearest service centre.',
    details: [
      'One-click booking confirmation',
      'PDF label download (A4 or 4×6 thermal)',
      'AWB number generated immediately',
      'Pickup scheduling or drop-off locator',
    ],
  },
  {
    number: '05',
    icon: Radio,
    title: 'Track and manage everything',
    description:
      'Follow every shipment in real time from a single dashboard — across all couriers, all orders. Share a tracking link with your customer directly.',
    details: [
      'Unified tracking across all carriers',
      'Status alerts: booked → in transit → delivered',
      'COD remittance dashboard',
      'Weight dispute filing in one click',
    ],
  },
]

const faqs = [
  {
    q: 'Which couriers are supported right now?',
    a: 'We are integrated with DTDC, Delhivery, Blue Dart, XpressBees, and Ecom Express at launch. More carriers are on the roadmap.',
  },
  {
    q: 'Is there a minimum monthly shipment volume?',
    a: 'No. Ship one parcel or ten thousand — the platform works the same either way. Pricing is per-shipment with no monthly commitments.',
  },
  {
    q: 'How does Cash on Delivery work?',
    a: 'Select COD when entering shipment details. The COD charge (typically ₹30–₹50) is shown upfront before you book. Remittance from the courier is tracked in your ShipOrbit wallet automatically.',
  },
  {
    q: 'What if the courier charges a different weight than I declared?',
    a: 'If you receive a weight discrepancy charge, you can raise a dispute directly from the shipment detail page. We submit it to the courier on your behalf and track the resolution.',
  },
  {
    q: 'How is the wallet charged?',
    a: 'Shipping charges are deducted from your wallet at the time of booking. You can top up anytime via UPI, NEFT, or card. A minimum balance of ₹500 is recommended to avoid booking failures.',
  },
  {
    q: 'Is my data shared with couriers or third parties?',
    a: 'Shipment details (names, addresses) are shared with the courier you book with — that is the minimum needed to create the shipment. We do not sell or share your data with any other third party.',
  },
]

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-16 text-center sm:px-6 md:pt-24">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          The process
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
          Simple end-to-end shipping
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          From account setup to delivered parcel — five steps, no surprises.
        </p>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <ol className="relative space-y-0">
          {steps.map(({ number, icon: Icon, title, description, details }, idx) => (
            <li key={number} className="relative flex gap-8 pb-12 last:pb-0">
              {/* Vertical connector */}
              {idx < steps.length - 1 && (
                <span
                  className="absolute left-[19px] top-10 h-full w-px bg-border"
                  aria-hidden="true"
                />
              )}

              {/* Step icon */}
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-background">
                <Icon size={17} className="text-accent" />
              </div>

              {/* Content */}
              <div className="flex-1 pt-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Step {number}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-primary">{title}</h2>
                <p className="mt-2 text-muted-foreground">{description}</p>
                <ul className="mt-4 space-y-1.5">
                  {details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="border-y bg-muted/40">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="text-center font-display text-3xl font-bold text-primary">
            Frequently asked questions
          </h2>
          <dl className="mt-10 space-y-4">
            {faqs.map(({ q, a }) => (
              <details
                key={q}
                className="group rounded-xl border bg-card open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium">
                  {q}
                  <span className="shrink-0 text-muted-foreground transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <dd className="px-5 pb-5 pt-0 text-sm text-muted-foreground">{a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">
            Ready to get started?
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            Join the waitlist and be among the first sellers on ShipOrbit.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
            >
              Join the waitlist <ArrowRight size={15} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/10"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
