import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy — ShipOrbit',
  description: 'How ShipOrbit collects, uses, and protects your personal information.',
}

const sections = [
  {
    title: 'Information we collect',
    body: `We collect information you provide directly — such as your name, email address, store details, and shipping addresses — when you create an account or use our services. We also collect usage data (pages visited, features used, timestamps) to improve the product, and technical data (IP address, browser type, device identifiers) for security and performance monitoring.`,
  },
  {
    title: 'How we use your information',
    body: `We use your information to provide and improve ShipOrbit, process shipments and payments, send transactional emails (booking confirmations, tracking updates, COD remittance notices), respond to support requests, and comply with legal obligations. We do not sell your personal data to third parties.`,
  },
  {
    title: 'Data sharing',
    body: `We share data with courier partners to the extent necessary to book and track shipments (pickup address, delivery address, declared value, weight). We also share data with payment processors for wallet top-ups and COD remittances, and with cloud infrastructure providers who process data on our behalf under strict confidentiality agreements.`,
  },
  {
    title: 'Cookies and tracking',
    body: `We use essential cookies to keep you logged in and remember your preferences. We use analytics cookies to understand how the product is used in aggregate. You can disable non-essential cookies in your browser settings; this will not affect core functionality.`,
  },
  {
    title: 'Data retention',
    body: `We retain account data for as long as your account is active. Shipment records are retained for seven years to support dispute resolution and compliance with Indian tax regulations. You may request deletion of your account at any time by contacting us; we will delete personal data within 30 days except where retention is required by law.`,
  },
  {
    title: 'Security',
    body: `We use industry-standard encryption (TLS in transit, AES-256 at rest) to protect your data. Access to production systems is restricted to authorised personnel and is logged. We conduct periodic security reviews and promptly address vulnerabilities. Despite these measures, no system is completely secure — please use a strong, unique password and enable two-factor authentication when available.`,
  },
  {
    title: 'Your rights',
    body: `You have the right to access, correct, or delete the personal data we hold about you. You may also object to certain processing or request a copy of your data in a portable format. To exercise any of these rights, email us at privacy@shiporbit.in. We will respond within 30 days.`,
  },
  {
    title: 'Changes to this policy',
    body: `We may update this policy from time to time. We will notify you of material changes by email or via an in-product notice at least 14 days before they take effect. Continued use of ShipOrbit after the effective date constitutes acceptance of the updated policy.`,
  },
  {
    title: 'Contact',
    body: `For privacy-related queries, write to privacy@shiporbit.in or to ShipOrbit Internet Pvt. Ltd., Bangalore, Karnataka, India.`,
  },
]

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      {/* Header */}
      <div className="mb-10">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Legal
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Effective date: 1 June 2025 &nbsp;·&nbsp; Last updated: 1 June 2025
        </p>
        <p className="mt-4 text-muted-foreground">
          ShipOrbit Internet Pvt. Ltd. (&quot;ShipOrbit&quot;, &quot;we&quot;, &quot;our&quot;)
          operates the shiporbit.in platform. This policy explains what personal data we collect,
          why we collect it, and how you can control it.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {sections.map(({ title, body }, i) => (
          <section key={title}>
            <h2 className="font-display text-lg font-semibold text-primary">
              {i + 1}. {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}
      </div>

      {/* Footer nav */}
      <div className="mt-12 flex flex-wrap gap-4 border-t pt-8 text-sm">
        <Link href="/legal/terms" className="text-accent hover:underline">
          Terms of Service
        </Link>
        <Link href="/contact" className="text-accent hover:underline">
          Contact us
        </Link>
      </div>
    </div>
  )
}
