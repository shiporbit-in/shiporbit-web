'use client'

import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { useQuotes } from '@/hooks/useQuotes'
import type { QuoteRequest } from '@/types'
import { Loader2 } from 'lucide-react'

const QuoteFormSchema = z
  .object({
    originPincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
    destinationPincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
    weight: z
      .string()
      .min(1, 'Enter a weight')
      .refine((v) => /^\d+$/.test(v), 'Whole numbers only')
      .refine((v) => parseInt(v) >= 1, 'Min 1 g')
      .refine((v) => parseInt(v) <= 70000, 'Max 70 kg (70,000 g)'),
    declaredValue: z
      .string()
      .min(1, 'Enter declared value')
      .refine((v) => /^\d+(\.\d+)?$/.test(v) && parseFloat(v) >= 1, 'Enter a valid amount'),
    paymentMode: z.enum(['prepaid', 'cod']),
  })
  .refine((d) => d.originPincode !== d.destinationPincode, {
    message: 'Origin and destination cannot be the same',
    path: ['destinationPincode'],
  })

type QuoteFormValues = z.infer<typeof QuoteFormSchema>

const fieldClass =
  'mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50'

interface Props {
  onSuccess: (
    quotes: Awaited<ReturnType<typeof import('@/lib/api/shipping').getQuotes>>,
    req: QuoteRequest,
  ) => void
}

export function QuoteRequestForm({ onSuccess }: Props) {
  const { mutate, isPending, error } = useQuotes()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({ resolver: resolver(QuoteFormSchema) })

  function onSubmit(data: QuoteFormValues) {
    const req: QuoteRequest = {
      originPincode: data.originPincode,
      destinationPincode: data.destinationPincode,
      weight: parseInt(data.weight, 10),
      paymentMode: data.paymentMode,
      declaredValue: parseFloat(data.declaredValue),
    }
    mutate(req, { onSuccess: (quotes) => onSuccess(quotes, req) })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Pincodes */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="originPincode" className="block text-sm font-medium">
            Pickup pincode
          </label>
          <input
            id="originPincode"
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="400001"
            className={fieldClass}
            {...register('originPincode')}
          />
          {errors.originPincode && (
            <p className="mt-1 text-xs text-destructive">{errors.originPincode.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="destinationPincode" className="block text-sm font-medium">
            Delivery pincode
          </label>
          <input
            id="destinationPincode"
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="560001"
            className={fieldClass}
            {...register('destinationPincode')}
          />
          {errors.destinationPincode && (
            <p className="mt-1 text-xs text-destructive">{errors.destinationPincode.message}</p>
          )}
        </div>
      </div>

      {/* Weight + declared value */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="weight" className="block text-sm font-medium">
            Weight <span className="font-normal text-muted-foreground">(grams)</span>
          </label>
          <input
            id="weight"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="500"
            className={fieldClass}
            {...register('weight')}
          />
          {errors.weight && (
            <p className="mt-1 text-xs text-destructive">{errors.weight.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="declaredValue" className="block text-sm font-medium">
            Declared value <span className="font-normal text-muted-foreground">(₹)</span>
          </label>
          <input
            id="declaredValue"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="1200"
            className={fieldClass}
            {...register('declaredValue')}
          />
          {errors.declaredValue && (
            <p className="mt-1 text-xs text-destructive">{errors.declaredValue.message}</p>
          )}
        </div>
      </div>

      {/* Payment mode */}
      <div>
        <p className="block text-sm font-medium">Payment mode</p>
        <div className="mt-2 flex gap-3">
          {(
            [
              { value: 'prepaid', label: 'Prepaid' },
              { value: 'cod', label: 'Cash on delivery' },
            ] as const
          ).map(({ value, label }) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2.5 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <input
                type="radio"
                value={value}
                {...register('paymentMode')}
                className="accent-primary"
              />
              {label}
            </label>
          ))}
        </div>
        {errors.paymentMode && (
          <p className="mt-1 text-xs text-destructive">{errors.paymentMode.message}</p>
        )}
      </div>

      {error && (
        <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          Failed to fetch rates. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Fetching rates…
          </>
        ) : (
          'Compare rates'
        )}
      </button>
    </form>
  )
}
