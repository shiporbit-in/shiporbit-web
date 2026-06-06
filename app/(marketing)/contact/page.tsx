import type { Metadata } from 'next'
import { Mail, Clock, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/marketing/contact-form'

export const metadata: Metadata = {
  title: 'Contact — ShipOrbit',
  description:
    'Get in touch with the ShipOrbit team. We respond to every message within 24 business hours.',
}

const contactInfo = [
  {
    icon: Mail,
    label: 'Email us',
    value: 'hello@shiporbit.in',
    note: 'Enterprise: enterprise@shiporbit.in',
  },
  {
    icon: Clock,
    label: 'Response time',
    value: 'Within 24 business hours',
    note: 'Mon–Fri, 10 am–7 pm IST',
  },
  {
    icon: MapPin,
    label: 'Based in',
    value: 'Bangalore, Karnataka',
    note: 'India',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 pb-8 pt-16 text-center sm:px-6 md:pt-24">
        <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
          Contact
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
          Get in touch
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          Questions about pricing, partnerships, or the product? We read every message.
        </p>
      </section>

      {/* Two-column */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-12 md:grid-cols-5">
          {/* Form — wider column */}
          <div className="md:col-span-3">
            <ContactForm />
          </div>

          {/* Info — narrower column */}
          <aside className="space-y-8 md:col-span-2">
            <div className="space-y-6">
              {contactInfo.map(({ icon: Icon, label, value, note }) => (
                <div key={label} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-sm text-muted-foreground">{value}</p>
                    {note && <p className="mt-0.5 text-xs text-muted-foreground/70">{note}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border bg-muted/50 p-5">
              <p className="text-sm font-semibold">Courier partnership?</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Send your coverage area and rate card to{' '}
                <a
                  href="mailto:partners@shiporbit.in"
                  className="font-medium text-accent hover:underline"
                >
                  partners@shiporbit.in
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
