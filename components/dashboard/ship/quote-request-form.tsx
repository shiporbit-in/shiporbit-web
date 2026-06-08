'use client'

import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { useQuotes } from '@/hooks/useQuotes'
import type { QuoteRequest } from '@/types'
import { Loader2, ArrowRight, CreditCard, Banknote, MapPin } from 'lucide-react'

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

const WEIGHT_PRESETS = [
  { label: '100 g', value: '100' },
  { label: '250 g', value: '250' },
  { label: '500 g', value: '500' },
  { label: '1 kg', value: '1000' },
  { label: '2 kg', value: '2000' },
  { label: '5 kg', value: '5000' },
]

const fieldClass =
  'w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50 transition-colors'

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
    setValue,
    watch,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: resolver(QuoteFormSchema),
    defaultValues: { paymentMode: 'prepaid' },
  })

  const currentWeight = watch('weight')
  const currentPaymentMode = watch('paymentMode')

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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">

      {/* ── Route ─────────────────────────────────────────────────── */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Route
        </p>
        <div className="flex items-start gap-3">
          {/* From */}
          <div className="flex-1">
            <div className="mb-1.5 flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <MapPin size={11} className="text-status-delivered" />
              Pickup pincode
            </div>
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

          {/* Arrow divider */}
          <div className="flex shrink-0 flex-col items-center pt-[22px]">
            <div className="flex items-center gap-0.5 text-muted-foreground/40">
              <div className="h-px w-5 bg-current" />
              <ArrowRight size={15} />
            </div>
          </div>

          {/* To */}
          <div className="flex-1">
            <div className="mb-1.5 flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <MapPin size={11} className="text-status-rto" />
              Delivery pincode
            </div>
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
      </div>

      <div className="h-px bg-border" />

      {/* ── Package weight ────────────────────────────────────────── */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Package weight
        </p>
        {/* Quick picks */}
        <div className="mb-3 flex flex-wrap gap-2">
          {WEIGHT_PRESETS.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              onClick={() => setValue('weight', value, { shouldValidate: true })}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                currentWeight === value
                  ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                  : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            id="weight"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="or type a custom weight"
            className={`${fieldClass} pr-14`}
            {...register('weight')}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
            grams
          </span>
        </div>
        {errors.weight && (
          <p className="mt-1 text-xs text-destructive">{errors.weight.message}</p>
        )}
      </div>

      {/* ── Declared value ────────────────────────────────────────── */}
      <div>
        <label
          htmlFor="declaredValue"
          className="mb-1 block text-xs font-semibold uppercase tracking-widest text-muted-foreground"
        >
          Declared value
        </label>
        <p className="mb-2.5 text-xs text-muted-foreground">
          Actual product value — used for insurance & COD remittance.
        </p>
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground">
            ₹
          </span>
          <input
            id="declaredValue"
            type="number"
            inputMode="numeric"
            min={1}
            placeholder="1200"
            className={`${fieldClass} pl-7`}
            {...register('declaredValue')}
          />
        </div>
        {errors.declaredValue && (
          <p className="mt-1 text-xs text-destructive">{errors.declaredValue.message}</p>
        )}
      </div>

      <div className="h-px bg-border" />

      {/* ── Payment mode ──────────────────────────────────────────── */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Payment mode
        </p>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              {
                value: 'prepaid',
                icon: CreditCard,
                label: 'Prepaid',
                desc: 'Customer pays online',
              },
              {
                value: 'cod',
                icon: Banknote,
                label: 'Cash on delivery',
                desc: '+₹30 COD handling charge',
              },
            ] as const
          ).map(({ value, icon: Icon, label, desc }) => {
            const active = currentPaymentMode === value
            return (
              <label
                key={value}
                className={`flex cursor-pointer flex-col gap-2.5 rounded-xl border-2 p-4 transition-all ${
                  active
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-border hover:border-primary/30 hover:bg-muted/40'
                }`}
              >
                <input
                  type="radio"
                  value={value}
                  className="sr-only"
                  {...register('paymentMode')}
                />
                <Icon size={20} className={active ? 'text-primary' : 'text-muted-foreground'} />
                <div>
                  <p
                    className={`text-sm font-semibold ${active ? 'text-primary' : 'text-foreground'}`}
                  >
                    {label}
                  </p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              </label>
            )
          })}
        </div>
        {errors.paymentMode && (
          <p className="mt-1 text-xs text-destructive">{errors.paymentMode.message}</p>
        )}
      </div>

      {error && (
        <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          Failed to fetch rates. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Fetching rates from all carriers…
          </>
        ) : (
          <>
            Compare rates
            <ArrowRight size={15} />
          </>
        )}
      </button>
    </form>
  )
}
