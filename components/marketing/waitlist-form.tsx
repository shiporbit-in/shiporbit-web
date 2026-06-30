'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { CheckCircle2, ArrowRight } from 'lucide-react'

const WaitlistSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  storeName: z.string().min(2, 'Store name must be at least 2 characters'),
  monthlyOrders: z.string().min(1, 'Please select your order volume'),
  platform: z.string().min(1, 'Please select your primary platform'),
})

type WaitlistValues = z.infer<typeof WaitlistSchema>

const orderRanges = [
  { value: '1-50', label: '1–50 orders / month' },
  { value: '51-200', label: '51–200 orders / month' },
  { value: '201-500', label: '201–500 orders / month' },
  { value: '500+', label: '500+ orders / month' },
]

const platforms = [
  { value: 'shopify', label: 'Shopify' },
  { value: 'woocommerce', label: 'WooCommerce' },
  { value: 'instagram', label: 'Instagram / WhatsApp' },
  { value: 'own-website', label: 'Own website' },
  { value: 'other', label: 'Other' },
]

const fieldClass =
  'mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50'

function simulateDelay() {
  return new Promise<void>((resolve) => setTimeout(resolve, 800))
}

export function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false)
  const [position] = useState(() => Math.floor(Math.random() * 200) + 800)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistValues>({ resolver: resolver(WaitlistSchema) })

  async function onSubmit() {
    await simulateDelay()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-status-delivered/10">
          <CheckCircle2 size={28} className="text-status-delivered" />
        </div>
        <h3 className="font-display text-xl font-bold text-primary">You are on the list!</h3>
        <p className="text-muted-foreground">
          You are <span className="font-semibold text-primary">#{position}</span> in line. We will
          email you when your early access is ready.
        </p>
        <p className="text-xs text-muted-foreground/70">
          Know a seller who ships a lot? Share ShipOrbit — everyone who refers someone moves up the
          list.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Your name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Shweta Tripathi"
            className={fieldClass}
            {...register('name')}
          />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Work email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="shweta@yourstore.com"
            className={fieldClass}
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="storeName" className="block text-sm font-medium">
          Store / brand name
        </label>
        <input
          id="storeName"
          type="text"
          placeholder="Shweta's Closet"
          className={fieldClass}
          {...register('storeName')}
        />
        {errors.storeName && (
          <p className="mt-1 text-xs text-destructive">{errors.storeName.message}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="monthlyOrders" className="block text-sm font-medium">
            Monthly orders
          </label>
          <select id="monthlyOrders" className={fieldClass} {...register('monthlyOrders')}>
            <option value="">Select range…</option>
            {orderRanges.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.monthlyOrders && (
            <p className="mt-1 text-xs text-destructive">{errors.monthlyOrders.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="platform" className="block text-sm font-medium">
            Primary platform
          </label>
          <select id="platform" className={fieldClass} {...register('platform')}>
            <option value="">Select platform…</option>
            {platforms.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.platform && (
            <p className="mt-1 text-xs text-destructive">{errors.platform.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {isSubmitting ? (
          'Securing your spot…'
        ) : (
          <>
            Join the waitlist <ArrowRight size={14} />
          </>
        )}
      </button>

      <p className="text-center text-xs text-muted-foreground">
        No credit card. No spam. Early access when we are ready.
      </p>
    </form>
  )
}
