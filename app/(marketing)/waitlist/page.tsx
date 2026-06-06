import type { Metadata } from 'next'
import { Sparkles, TrendingDown, Shield, Zap } from 'lucide-react'
import { WaitlistForm } from '@/components/marketing/waitlist-form'

export const metadata: Metadata = {
  title: 'Join the Waitlist — ShipOrbit',
  description:
    'Get early access to ShipOrbit — transparent shipping rates, no hidden fees, and weight-dispute protection for Indian D2C sellers.',
}

const perks = [
  {
    icon: TrendingDown,
    title: 'Locked-in early rates',
    description: 'Early members keep their rate tier for life, even as pricing scales.',
  },
  {
    icon: Sparkles,
    title: 'Shape the product',
    description: 'Direct line to the team. Your pain points become our next features.',
  },
  {
    icon: Shield,
    title: 'Weight-dispute beta',
    description: 'Be first to use our automated dispute filing — before it is publicly available.',
  },
  {
    icon: Zap,
    title: 'Onboarding priority',
    description: 'Skip the queue when we open. Your account is set up within 24 hours.',
  },
]

export default function WaitlistPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-16 text-center sm:px-6 md:pt-24">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Early access
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
          Be first in orbit
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          We are onboarding Indian D2C sellers in batches. Grab your spot — it takes 60 seconds.
        </p>
      </section>

      {/* Two-column */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-12 md:grid-cols-5">
          {/* Form — wider column */}
          <div className="md:col-span-3">
            <WaitlistForm />
          </div>

          {/* Perks — narrower column */}
          <aside className="space-y-6 md:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              What early members get
            </p>
            <div className="space-y-5">
              {perks.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border bg-muted/50 p-5">
              <p className="text-sm font-semibold">Already shipping a lot?</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                If you are processing 500+ orders per month, email{' '}
                <a
                  href="mailto:enterprise@shiporbit.in"
                  className="font-medium text-accent hover:underline"
                >
                  enterprise@shiporbit.in
                </a>{' '}
                for a direct onboarding call.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
