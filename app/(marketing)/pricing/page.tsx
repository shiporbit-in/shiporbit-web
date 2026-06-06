import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pricing — ShipOrbit',
  description:
    'No subscription fees. Pay only for what you ship — with every charge shown upfront before you book.',
}

const plans = [
  {
    name: 'Starter',
    price: '₹0',
    period: 'forever',
    tagline: 'For sellers just getting started',
    cta: { label: 'Join waitlist', href: '/waitlist' },
    highlight: false,
    features: [
      'Up to 50 shipments/month',
      'Live rate comparison — all carriers',
      'Shipping label generation',
      'Basic shipment tracking',
      'Email support',
      'Wallet-based payments',
    ],
  },
  {
    name: 'Growth',
    price: '₹1,999',
    period: 'per month',
    tagline: 'For growing D2C brands',
    cta: { label: 'Join waitlist', href: '/waitlist' },
    highlight: true,
    features: [
      'Unlimited shipments',
      'Up to 5% volume rate discount',
      'Priority pickup scheduling',
      'COD remittance dashboard',
      'Weight dispute management',
      'Advanced analytics & exports',
      'Priority email + phone support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'talk to us',
    tagline: 'For high-volume operations',
    cta: { label: 'Contact us', href: '/contact' },
    highlight: false,
    features: [
      'Everything in Growth',
      'Negotiated carrier rates',
      'Dedicated account manager',
      'REST API access',
      'Shopify / WooCommerce integration',
      'SLA-backed uptime',
      'Custom invoicing & GST reports',
    ],
  },
]

const included = [
  'Rate comparison across all carriers',
  'Shipping label PDF (A4 & thermal)',
  'AWB generation',
  'Shipment tracking page',
  'No setup fee',
  'No cancellation fee',
]

const faqs = [
  {
    q: 'How do you make money if there are no hidden fees?',
    a: 'ShipOrbit earns a small margin on the negotiated courier rates — the same way a travel aggregator works. The rate you see is the final rate you pay. No separate "platform fee" is charged on top.',
  },
  {
    q: 'What counts as a "shipment" for the Starter plan limit?',
    a: 'Any successfully booked shipment (label generated) counts toward the monthly limit. Cancelled bookings are not counted.',
  },
  {
    q: 'Can I upgrade or downgrade my plan at any time?',
    a: 'Yes. Plan changes take effect at the start of the next billing cycle. Unused wallet balance always carries forward.',
  },
  {
    q: 'Are COD charges included in the rate shown?',
    a: 'Yes. When you select COD mode, the COD charge (typically ₹30–₹50 per carrier) is added to the displayed rate before you confirm the booking — so the total is always visible upfront.',
  },
  {
    q: 'Is GST charged on the ShipOrbit fee?',
    a: '18% GST is applicable on the ShipOrbit platform fee as per Indian tax regulations. Your tax invoice is generated automatically for every transaction.',
  },
]

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-16 text-center sm:px-6 md:pt-24">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Pricing
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
          Pay for what you ship.
          <br />
          Nothing else.
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          No subscriptions required to get started. Every charge — fuel surcharges, COD fees, GST —
          is shown before you confirm a booking.
        </p>
      </section>

      {/* Plans */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map(({ name, price, period, tagline, cta, highlight, features }) => (
            <div
              key={name}
              className={`flex flex-col rounded-2xl border p-8 ${
                highlight ? 'border-accent bg-primary text-primary-foreground shadow-lg' : 'bg-card'
              }`}
            >
              {highlight && (
                <span className="mb-4 self-start rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <p
                className={`text-sm font-semibold ${highlight ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}
              >
                {name}
              </p>
              <p className="mt-2 font-display text-4xl font-bold">{price}</p>
              <p
                className={`text-xs ${highlight ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}
              >
                {period}
              </p>
              <p
                className={`mt-3 text-sm ${highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}
              >
                {tagline}
              </p>

              <Link
                href={cta.href}
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                  highlight
                    ? 'bg-white text-primary hover:bg-white/90'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90'
                }`}
              >
                {cta.label} <ArrowRight size={14} />
              </Link>

              <ul className="mt-8 space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={15}
                      className={`mt-0.5 shrink-0 ${highlight ? 'text-white' : 'text-status-delivered'}`}
                    />
                    <span className={highlight ? 'text-primary-foreground/90' : ''}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Always included */}
      <section className="border-y bg-muted/40">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-center font-display text-2xl font-bold text-primary">
            Always included — on every plan
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {included.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm">
                <Check size={14} className="shrink-0 text-status-delivered" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-center font-display text-3xl font-bold text-primary">
          Pricing questions
        </h2>
        <dl className="mt-10 space-y-4">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group rounded-xl border bg-card open:shadow-sm">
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
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">
            Start shipping on your terms
          </h2>
          <p className="mt-4 text-primary-foreground/80">Free to start. No credit card required.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
            >
              Join the waitlist <ArrowRight size={15} />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/10"
            >
              See how it works
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
