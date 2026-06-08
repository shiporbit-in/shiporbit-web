import Link from 'next/link'
import { ArrowRight, ShieldCheck, Truck, MapPin, Wallet, Zap, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  { value: '5+', label: 'Courier partners' },
  { value: '₹0', label: 'Hidden charges' },
  { value: 'COD', label: 'Cash on delivery' },
  { value: '24/7', label: 'Shipment tracking' },
]

const features = [
  {
    icon: TrendingDown,
    title: 'Compare rates instantly',
    description:
      'See prices from all major couriers side-by-side. Pick the best rate in seconds, not hours.',
  },
  {
    icon: ShieldCheck,
    title: 'No hidden fees',
    description:
      'What you see is what you pay. Fuel surcharges and COD charges are shown upfront, always.',
  },
  {
    icon: Truck,
    title: 'All major carriers',
    description:
      'DTDC, Delhivery, Blue Dart, XpressBees, Ecom Express — one dashboard for all of them.',
  },
  {
    icon: MapPin,
    title: 'Real-time tracking',
    description:
      'Live shipment status for you and your customers across all carriers, unified in one view.',
  },
  {
    icon: Wallet,
    title: 'COD management',
    description:
      'Cash on delivery orders with automatic remittance tracking and dispute resolution.',
  },
  {
    icon: Zap,
    title: 'Up and running fast',
    description:
      'Create your account, complete KYC, and ship your first order — all in under 10 minutes.',
  },
]

const steps = [
  {
    step: '01',
    title: 'Enter shipment details',
    description:
      'Origin, destination, weight, and declared value — all we need to fetch live rates.',
  },
  {
    step: '02',
    title: 'Compare and pick',
    description: 'Live rates from every integrated carrier — sorted by price, speed, or rating.',
  },
  {
    step: '03',
    title: 'Book & ship',
    description: 'Confirm, download your shipping label, and hand the parcel to the courier.',
  },
]

const mockRates = [
  { name: 'Blue Dart', type: 'Express', days: '1 day', price: '₹138', best: false },
  { name: 'Delhivery', type: 'Standard', days: '3 days', price: '₹60', best: false },
  { name: 'XpressBees', type: 'Standard', days: '4 days', price: '₹52', best: false },
  { name: 'DTDC', type: 'Economy', days: '5 days', price: '₹44', best: true },
]

const carriers = ['DTDC', 'Delhivery', 'Blue Dart', 'XpressBees', 'Ecom Express']

export default function Home() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Copy */}
          <div>
            <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              Now in Early Access
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl md:text-6xl">
              Ship smarter.
              <br />
              Save more.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Compare courier rates across DTDC, Delhivery, Blue Dart & more — with transparent
              pricing and zero hidden fees.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/rates"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Try live rates <ArrowRight size={15} />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                How it works
              </Link>
            </div>
          </div>

          {/* Rate comparison mockup — links to live calculator */}
          <Link href="/rates" className="group block rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Rate Comparison
            </p>
            <p className="mt-1 text-sm text-foreground">
              Mumbai → Delhi &middot; 500 g &middot; Prepaid
            </p>
            <div className="mt-4 space-y-2.5">
              {mockRates.map((r) => (
                <div
                  key={r.name}
                  className={cn(
                    'flex items-center justify-between rounded-lg border px-4 py-3 text-sm',
                    r.best &&
                      'border-status-delivered/40 bg-status-delivered/5 ring-1 ring-status-delivered/20',
                  )}
                >
                  <div>
                    <span className="font-medium">{r.name}</span>
                    {r.best && (
                      <span className="ml-2 rounded-full bg-status-delivered px-2 py-0.5 text-[10px] font-medium text-white">
                        Best value
                      </span>
                    )}
                    <p className="text-xs text-muted-foreground">
                      {r.type} &middot; {r.days}
                    </p>
                  </div>
                  <span className="font-semibold">{r.price}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs font-medium text-accent group-hover:underline">
              Try with your own pincodes →
            </p>
          </Link>
        </div>
      </section>

      {/* ── Stats strip ────────────────────────────────────────────────────── */}
      <section className="border-y bg-muted/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="px-6 py-8 text-center">
              <p className="font-display text-3xl font-bold text-primary">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
            Everything you need to ship confidently
          </h2>
          <p className="mt-4 text-muted-foreground">
            Built for Indian D2C sellers tired of surprise charges and manual rate lookups.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Icon size={20} className="text-accent" />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────────── */}
      <section className="border-y bg-muted/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 className="text-center font-display text-3xl font-bold text-primary sm:text-4xl">
            From quote to courier in 3 steps
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map(({ step, title, description }) => (
              <div key={step} className="text-center">
                <span className="font-display text-6xl font-bold text-accent/20">{step}</span>
                <h3 className="mt-2 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              See the full walkthrough <ArrowRight size={14} />
            </Link>
          </p>
        </div>
      </section>

      {/* ── Carrier strip ──────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-center text-sm text-muted-foreground">
          Integrated with India&apos;s top courier partners
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          {carriers.map((name) => (
            <span
              key={name}
              className="rounded-md border bg-card px-5 py-2.5 text-sm font-medium text-foreground/70"
            >
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* ── CTA banner ─────────────────────────────────────────────────────── */}
      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-primary-foreground sm:text-4xl">
            See your shipping rates in seconds
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            No account needed. Enter your pincode and weight — we do the rest.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/rates"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
            >
              Try rate calculator <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/10"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
