import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About — ShipOrbit',
  description:
    'We are building the shipping layer that Indian D2C sellers deserve — transparent, reliable, and fair.',
}

const values = [
  {
    title: 'Transparency first',
    description:
      'Every rupee you pay is visible before you confirm. No post-billing surprises, no vague "handling charges".',
  },
  {
    title: 'Seller-side always',
    description:
      'We work for you, not the couriers. When there is a dispute, we file it on your behalf and track it to resolution.',
  },
  {
    title: 'Simple over clever',
    description:
      'Shipping is already complicated enough. We hide the complexity so you can focus on selling, not logistics.',
  },
  {
    title: 'Built to last',
    description:
      'We are not chasing growth at the cost of reliability. Uptime, data integrity, and fair pricing are non-negotiable.',
  },
]

const team = [
  {
    name: 'Arjun Mehta',
    role: 'Co-founder & CEO',
    bio: 'Previously ran logistics for a mid-size D2C brand. Grew tired of unexplained courier bills.',
  },
  {
    name: 'Neha Sinha',
    role: 'Co-founder & CTO',
    bio: 'Built integrations for three courier APIs before deciding to build the aggregation layer herself.',
  },
  {
    name: 'Vikram Rao',
    role: 'Head of Carrier Partnerships',
    bio: '10 years negotiating freight contracts. Brings the rates that small sellers could never access alone.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-16 text-center sm:px-6 md:pt-24">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Our story
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
          Built by sellers,
          <br />
          for sellers
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          ShipOrbit started from a simple frustration: why does every courier bill look different
          from the rate we were quoted? We decided to fix that.
        </p>
      </section>

      {/* Mission */}
      <section className="border-y bg-muted/40">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-primary">
            The problem we are solving
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              India has hundreds of thousands of D2C sellers — on Shopify, on Instagram, on their
              own websites. They all need to ship. And they all get burned by the same things:
              weight discrepancies they cannot dispute, fuel surcharges that appear after booking,
              COD remittances that take weeks and arrive without explanation.
            </p>
            <p>
              Large brands negotiate directly with couriers and have dedicated account managers who
              handle disputes. Small and mid-size sellers do not get that treatment — they absorb
              the losses and move on.
            </p>
            <p>
              ShipOrbit changes that. We aggregate the best rates from every major courier, show you
              the complete cost before you book, and fight weight disputes on your behalf. The same
              advantage that large brands have, available to every seller from order one.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-primary">What we stand for</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {values.map(({ title, description }) => (
            <div key={title} className="rounded-xl border bg-card p-6">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      {/*
      <section className="border-y bg-muted/40">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-primary">The team</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {team.map(({ name, role, bio }) => (
              <div key={name} className="rounded-xl border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                  {name[0]}
                </div>
                <p className="mt-4 font-semibold">{name}</p>
                <p className="text-xs font-medium text-accent">{role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* CTA */}
      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">
            Come ship with us
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            We are in early access. Join the waitlist and help shape the product.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-white/90"
            >
              Join the waitlist <ArrowRight size={15} />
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
