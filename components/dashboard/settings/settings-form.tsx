'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { mockUser } from '@/lib/mock-data'
import { CheckCircle2 } from 'lucide-react'

const businessTypes = [
  { value: 'sole_proprietor', label: 'Sole Proprietor' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'llp', label: 'LLP' },
  { value: 'private_limited', label: 'Private Limited' },
  { value: 'public_limited', label: 'Public Limited' },
]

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

const StoreSchema = z.object({
  storeName: z.string().min(2, 'Store name must be at least 2 characters'),
  businessType: z.string().min(1, 'Select a business type'),
  gst: z
    .string()
    .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Enter a valid GSTIN')
    .or(z.literal('')),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
})

const AddressSchema = z.object({
  contactName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  line1: z.string().min(5, 'Address must be at least 5 characters'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter city'),
  state: z.string().min(1, 'Select a state'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
})

type StoreValues = z.infer<typeof StoreSchema>
type AddressValues = z.infer<typeof AddressSchema>

const fieldClass =
  'mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50'

function delay(ms = 700) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

function SavedBanner() {
  return (
    <div className="flex items-center gap-2 rounded-md bg-status-delivered/10 px-3 py-2 text-sm text-status-delivered">
      <CheckCircle2 size={15} />
      Saved successfully
    </div>
  )
}

function StoreSection() {
  const [saved, setSaved] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StoreValues>({
    resolver: resolver(StoreSchema),
    defaultValues: {
      storeName: mockUser.companyName ?? '',
      businessType: 'private_limited',
      gst: mockUser.gstin ?? '',
      phone: mockUser.phone,
    },
  })

  async function onSubmit() {
    await delay()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <section className="rounded-xl border bg-card p-6">
      <h2 className="font-semibold">Store information</h2>
      <p className="mt-0.5 text-sm text-muted-foreground">Basic details about your business.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Store / brand name</label>
            <input type="text" className={fieldClass} {...register('storeName')} />
            {errors.storeName && (
              <p className="mt-1 text-xs text-destructive">{errors.storeName.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium">Business type</label>
            <select className={fieldClass} {...register('businessType')}>
              <option value="">Select…</option>
              {businessTypes.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            {errors.businessType && (
              <p className="mt-1 text-xs text-destructive">{errors.businessType.message}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">
              GSTIN <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="22AAAAA0000A1Z5"
              className={fieldClass}
              {...register('gst')}
            />
            {errors.gst && <p className="mt-1 text-xs text-destructive">{errors.gst.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Mobile number</label>
            <input type="tel" className={fieldClass} {...register('phone')} />
            {errors.phone && (
              <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {isSubmitting ? 'Saving…' : 'Save changes'}
          </button>
          {saved && <SavedBanner />}
        </div>
      </form>
    </section>
  )
}

function AddressSection() {
  const [saved, setSaved] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddressValues>({
    resolver: resolver(AddressSchema),
    defaultValues: {
      contactName: mockUser.name,
      phone: mockUser.phone,
      line1: '42 Linking Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
    },
  })

  async function onSubmit() {
    await delay()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <section className="rounded-xl border bg-card p-6">
      <h2 className="font-semibold">Pickup address</h2>
      <p className="mt-0.5 text-sm text-muted-foreground">Where couriers collect your shipments.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">Contact name</label>
            <input type="text" className={fieldClass} {...register('contactName')} />
            {errors.contactName && (
              <p className="mt-1 text-xs text-destructive">{errors.contactName.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium">Mobile number</label>
            <input type="tel" className={fieldClass} {...register('phone')} />
            {errors.phone && (
              <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Address line 1</label>
          <input type="text" className={fieldClass} {...register('line1')} />
          {errors.line1 && <p className="mt-1 text-xs text-destructive">{errors.line1.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">
            Address line 2 <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            type="text"
            placeholder="Locality / Landmark"
            className={fieldClass}
            {...register('line2')}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium">City</label>
            <input type="text" className={fieldClass} {...register('city')} />
            {errors.city && <p className="mt-1 text-xs text-destructive">{errors.city.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">State</label>
            <select className={fieldClass} {...register('state')}>
              <option value="">Select…</option>
              {indianStates.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {errors.state && (
              <p className="mt-1 text-xs text-destructive">{errors.state.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium">Pincode</label>
            <input
              type="text"
              inputMode="numeric"
              className={fieldClass}
              {...register('pincode')}
            />
            {errors.pincode && (
              <p className="mt-1 text-xs text-destructive">{errors.pincode.message}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {isSubmitting ? 'Saving…' : 'Save changes'}
          </button>
          {saved && <SavedBanner />}
        </div>
      </form>
    </section>
  )
}

export function SettingsForm() {
  return (
    <div className="space-y-6">
      <StoreSection />
      <AddressSection />
    </div>
  )
}
