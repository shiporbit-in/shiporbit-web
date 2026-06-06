import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service — ShipOrbit',
  description: 'The terms that govern your use of the ShipOrbit platform.',
}

const sections = [
  {
    title: 'Acceptance of terms',
    body: `By creating a ShipOrbit account or using any part of the platform, you agree to these Terms of Service and our Privacy Policy. If you do not agree, do not use ShipOrbit. If you are using ShipOrbit on behalf of a business, you represent that you have authority to bind that business to these terms.`,
  },
  {
    title: 'The ShipOrbit service',
    body: `ShipOrbit is a shipping aggregation platform that allows registered sellers to compare courier rates, book shipments, track deliveries, and manage COD remittances. We act as an intermediary between you and the courier partners; the actual carriage contract is between you and the courier you select. ShipOrbit is not a courier and does not take physical possession of your shipments.`,
  },
  {
    title: 'Eligibility and accounts',
    body: `You must be at least 18 years old and legally capable of entering contracts to use ShipOrbit. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. Notify us immediately at security@shiporbit.in if you suspect unauthorised access.`,
  },
  {
    title: 'Prohibited uses',
    body: `You must not use ShipOrbit to ship prohibited or hazardous goods (as defined by the courier partners and applicable Indian law), to commit fraud or misrepresent shipment contents or value, to violate any applicable export control or sanctions regulations, or to attempt to reverse-engineer, scrape, or disrupt the platform.`,
  },
  {
    title: 'Rates, billing, and wallet',
    body: `Rates shown are indicative and based on the declared weight and dimensions you provide. Final charges may differ if the courier records a different weight or if additional surcharges apply (fuel, remote area, etc.). You authorise ShipOrbit to debit your wallet for the estimated charge at the time of booking and to apply any adjustment once the courier confirms the final weight. Wallet top-ups are non-refundable except as required by law.`,
  },
  {
    title: 'Weight disputes',
    body: `If you believe a courier has applied an incorrect weight, you may raise a dispute through the ShipOrbit dashboard within 7 days of the shipment being delivered or returned. We will file the dispute on your behalf and communicate the outcome. ShipOrbit makes no guarantee that disputes will be resolved in your favour; outcomes depend entirely on the courier's decision.`,
  },
  {
    title: 'COD remittances',
    body: `For cash-on-delivery shipments, the courier collects payment from your customer and remits it to ShipOrbit, which then credits your wallet after deducting any outstanding charges. Remittance timelines depend on the courier (typically 7–10 business days after delivery). ShipOrbit is not liable for delays caused by the courier.`,
  },
  {
    title: 'Limitation of liability',
    body: `To the maximum extent permitted by law, ShipOrbit's total liability to you for any claim arising out of or relating to these terms or the service shall not exceed the total fees paid by you to ShipOrbit in the three months preceding the claim. ShipOrbit is not liable for indirect, incidental, consequential, or punitive damages, loss of profit, or loss of data.`,
  },
  {
    title: 'Termination',
    body: `Either party may terminate the relationship at any time. You may close your account from the Settings page; we will process any pending shipments and remit any wallet balance (minus outstanding charges) within 14 business days. We may suspend or terminate your account immediately for material breach of these terms.`,
  },
  {
    title: 'Governing law',
    body: `These terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of the courts of Bangalore, Karnataka.`,
  },
  {
    title: 'Changes to these terms',
    body: `We may update these terms from time to time. We will give you at least 14 days' notice of material changes via email or in-product notice. Continued use after the effective date constitutes acceptance.`,
  },
  {
    title: 'Contact',
    body: `For questions about these terms, email legal@shiporbit.in or write to ShipOrbit Internet Pvt. Ltd., Bangalore, Karnataka, India.`,
  },
]

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      {/* Header */}
      <div className="mb-10">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Legal
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Effective date: 1 June 2025 &nbsp;·&nbsp; Last updated: 1 June 2025
        </p>
        <p className="mt-4 text-muted-foreground">
          Please read these terms carefully before using ShipOrbit. They form a binding agreement
          between you and ShipOrbit Internet Pvt. Ltd.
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
        <Link href="/legal/privacy" className="text-accent hover:underline">
          Privacy Policy
        </Link>
        <Link href="/contact" className="text-accent hover:underline">
          Contact us
        </Link>
      </div>
    </div>
  )
}
