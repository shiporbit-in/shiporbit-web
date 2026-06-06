'use client'

import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { bookShipment } from '@/lib/api/shipping'
import { useMutation } from '@tanstack/react-query'
import type { Quote, QuoteRequest, Shipment } from '@/types'
import { ArrowLeft, Clock } from 'lucide-react'

const indianStates = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

const AddressSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  line1: z.string().min(5, 'Address must be at least 5 characters'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter city'),
  state: z.string().min(1, 'Select a state'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
})

const BookingSchema = z.object({
  origin: AddressSchema,
  destination: AddressSchema,
  orderReference: z.string().optional(),
})

type BookingFormValues = z.infer<typeof BookingSchema>

const fieldClass =
  'mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50'

function AddressSection({
  prefix,
  title,
  pincode,
  register,
  errors,
}: {
  prefix: 'origin' | 'destination'
  title: string
  pincode: string
  register: ReturnType<typeof useForm<BookingFormValues>>['register']
  errors: ReturnType<typeof useForm<BookingFormValues>>['formState']['errors']
}) {
  const e = prefix === 'origin' ? errors.origin : errors.destination
  return (
    <div className="space-y-4">
      <h3 className="font-medium">{title}</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium">Contact name</label>
          <input
            type="text"
            placeholder="Full name"
            className={fieldClass}
            {...register(`${prefix}.name`)}
          />
          {e?.name && <p className="mt-1 text-xs text-destructive">{e.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Mobile number</label>
          <input
            type="tel"
            placeholder="9876543210"
            className={fieldClass}
            {...register(`${prefix}.phone`)}
          />
          {e?.phone && <p className="mt-1 text-xs text-destructive">{e.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Address line 1</label>
        <input
          type="text"
          placeholder="House / Flat, Building, Street"
          className={fieldClass}
          {...register(`${prefix}.line1`)}
        />
        {e?.line1 && <p className="mt-1 text-xs text-destructive">{e.line1.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium">
          Address line 2 <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          type="text"
          placeholder="Locality / Landmark"
          className={fieldClass}
          {...register(`${prefix}.line2`)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium">City</label>
          <input
            type="text"
            placeholder="Mumbai"
            className={fieldClass}
            {...register(`${prefix}.city`)}
          />
          {e?.city && <p className="mt-1 text-xs text-destructive">{e.city.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">State</label>
          <select className={fieldClass} {...register(`${prefix}.state`)}>
            <option value="">Select…</option>
            {indianStates.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {e?.state && <p className="mt-1 text-xs text-destructive">{e.state.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium">Pincode</label>
          <input
            type="text"
            inputMode="numeric"
            defaultValue={pincode}
            className={fieldClass}
            {...register(`${prefix}.pincode`)}
          />
          {e?.pincode && <p className="mt-1 text-xs text-destructive">{e.pincode.message}</p>}
        </div>
      </div>
    </div>
  )
}

interface Props {
  quote: Quote
  request: QuoteRequest
  onSuccess: (shipment: Shipment) => void
  onBack: () => void
}

export function AddressBookingForm({ quote, request, onSuccess, onBack }: Props) {
  const { mutate, isPending, error } = useMutation({
    mutationFn: bookShipment,
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormValues>({ resolver: resolver(BookingSchema) })

  function onSubmit(data: BookingFormValues) {
    mutate(
      {
        quoteId: quote.id,
        origin: { ...data.origin, country: 'India', line2: data.origin.line2 ?? '' },
        destination: { ...data.destination, country: 'India', line2: data.destination.line2 ?? '' },
        weight: request.weight,
        paymentMode: request.paymentMode,
        declaredValue: request.declaredValue,
        orderReference: data.orderReference,
      },
      { onSuccess },
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Selected quote summary */}
      <div className="flex items-center justify-between rounded-xl border bg-primary/5 px-5 py-4">
        <div>
          <p className="font-semibold">
            {quote.courier.name} — {quote.serviceType}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock size={13} />
            {quote.estimatedDays === 1 ? 'By tomorrow' : `${quote.estimatedDays} business days`}
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-xl font-bold text-primary">₹{quote.totalCharge}</p>
          <button
            type="button"
            onClick={onBack}
            className="mt-0.5 flex items-center gap-1 text-xs text-accent hover:underline"
          >
            <ArrowLeft size={12} /> Change
          </button>
        </div>
      </div>

      {/* Addresses */}
      <div className="rounded-xl border bg-card p-6">
        <AddressSection
          prefix="origin"
          title="Pickup address"
          pincode={request.originPincode}
          register={register}
          errors={errors}
        />
      </div>

      <div className="rounded-xl border bg-card p-6">
        <AddressSection
          prefix="destination"
          title="Delivery address"
          pincode={request.destinationPincode}
          register={register}
          errors={errors}
        />
      </div>

      {/* Order reference */}
      <div className="rounded-xl border bg-card p-6">
        <label className="block text-sm font-medium">
          Order reference <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          type="text"
          placeholder="Your internal order ID"
          className={fieldClass}
          {...register('orderReference')}
        />
      </div>

      {error && (
        <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          Booking failed. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {isPending ? 'Confirming booking…' : `Confirm & book — ₹${quote.totalCharge}`}
      </button>
    </form>
  )
}
