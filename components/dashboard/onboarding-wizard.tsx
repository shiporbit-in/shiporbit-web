'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { submitOnboarding } from '@/lib/api/onboarding'
import { CheckCircle2, Store, MapPin } from 'lucide-react'

// ─── Schemas ───────────────────────────────────────────────────────────────

const StoreSchema = z.object({
  storeName: z.string().min(2, 'Store name must be at least 2 characters'),
  businessType: z.string().min(1, 'Please select a business type'),
  gst: z
    .string()
    .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Enter a valid GSTIN')
    .or(z.literal('')),
})

const AddressSchema = z.object({
  pickupContact: z.string().min(2, 'Contact name must be at least 2 characters'),
  pickupPhone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  addressLine1: z.string().min(5, 'Address must be at least 5 characters'),
  addressLine2: z.string().optional(),
  city: z.string().min(2, 'Enter your city'),
  state: z.string().min(1, 'Please select a state'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
})

type StoreValues = z.infer<typeof StoreSchema>
type AddressValues = z.infer<typeof AddressSchema>

// ─── Constants ─────────────────────────────────────────────────────────────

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

const fieldClass =
  'mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50'

// ─── Step indicator ─────────────────────────────────────────────────────────

function StepIndicator({ step }: { step: 1 | 2 }) {
  const steps = [
    { n: 1, label: 'Store details', icon: Store },
    { n: 2, label: 'Pickup address', icon: MapPin },
  ]
  return (
    <div className="mb-8 flex items-center gap-0">
      {steps.map(({ n, label, icon: Icon }, i) => (
        <div key={n} className="flex flex-1 items-center">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors ${
                step >= n
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-muted-foreground'
              }`}
            >
              {step > n ? <CheckCircle2 size={16} /> : <Icon size={16} />}
            </div>
            <span
              className={`mt-1.5 text-xs font-medium ${step >= n ? 'text-primary' : 'text-muted-foreground'}`}
            >
              {label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`mx-2 mb-5 h-0.5 flex-1 transition-colors ${step > 1 ? 'bg-primary' : 'bg-border'}`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

// ─── Wizard ─────────────────────────────────────────────────────────────────

export function OnboardingWizard() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2>(1)
  const [storeData, setStoreData] = useState<StoreValues | null>(null)
  const [done, setDone] = useState(false)

  const storeForm = useForm<StoreValues>({ resolver: resolver(StoreSchema) })
  const addressForm = useForm<AddressValues>({ resolver: resolver(AddressSchema) })

  async function onStoreSubmit(data: StoreValues) {
    setStoreData(data)
    setStep(2)
  }

  async function onAddressSubmit(data: AddressValues) {
    if (!storeData) return
    await submitOnboarding({
      storeName: storeData.storeName,
      businessType: storeData.businessType,
      gst: storeData.gst,
      pickupContact: data.pickupContact,
      pickupPhone: data.pickupPhone,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2 ?? '',
      city: data.city,
      state: data.state,
      pincode: data.pincode,
    })
    setDone(true)
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-status-delivered/10">
            <CheckCircle2 size={32} className="text-status-delivered" />
          </div>
          <h2 className="font-display text-2xl font-bold text-primary">You are all set!</h2>
          <p className="text-muted-foreground">
            Your store and pickup address have been saved. Start comparing courier rates and booking
            your first shipment.
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go to dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-primary">Set up your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Two quick steps and you are ready to ship.
        </p>
      </div>

      <StepIndicator step={step} />

      {/* Step 1 — Store details */}
      {step === 1 && (
        <form
          onSubmit={storeForm.handleSubmit(onStoreSubmit)}
          noValidate
          className="space-y-5 rounded-xl border bg-card p-6"
        >
          <div>
            <label htmlFor="storeName" className="block text-sm font-medium">
              Store / brand name
            </label>
            <input
              id="storeName"
              type="text"
              placeholder="User's Closet"
              className={fieldClass}
              {...storeForm.register('storeName')}
            />
            {storeForm.formState.errors.storeName && (
              <p className="mt-1 text-xs text-destructive">
                {storeForm.formState.errors.storeName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="businessType" className="block text-sm font-medium">
              Business type
            </label>
            <select
              id="businessType"
              className={fieldClass}
              {...storeForm.register('businessType')}
            >
              <option value="">Select type…</option>
              {businessTypes.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            {storeForm.formState.errors.businessType && (
              <p className="mt-1 text-xs text-destructive">
                {storeForm.formState.errors.businessType.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="gst" className="block text-sm font-medium">
              GSTIN <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <input
              id="gst"
              type="text"
              placeholder="22AAAAA0000A1Z5"
              className={fieldClass}
              {...storeForm.register('gst')}
            />
            {storeForm.formState.errors.gst && (
              <p className="mt-1 text-xs text-destructive">
                {storeForm.formState.errors.gst.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={storeForm.formState.isSubmitting}
            className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            Next: Pickup address
          </button>
        </form>
      )}

      {/* Step 2 — Pickup address */}
      {step === 2 && (
        <form
          onSubmit={addressForm.handleSubmit(onAddressSubmit)}
          noValidate
          className="space-y-5 rounded-xl border bg-card p-6"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pickupContact" className="block text-sm font-medium">
                Contact name
              </label>
              <input
                id="pickupContact"
                type="text"
                placeholder="Shweta Sharma"
                className={fieldClass}
                {...addressForm.register('pickupContact')}
              />
              {addressForm.formState.errors.pickupContact && (
                <p className="mt-1 text-xs text-destructive">
                  {addressForm.formState.errors.pickupContact.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="pickupPhone" className="block text-sm font-medium">
                Mobile number
              </label>
              <input
                id="pickupPhone"
                type="tel"
                autoComplete="tel"
                placeholder="9876543210"
                className={fieldClass}
                {...addressForm.register('pickupPhone')}
              />
              {addressForm.formState.errors.pickupPhone && (
                <p className="mt-1 text-xs text-destructive">
                  {addressForm.formState.errors.pickupPhone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="addressLine1" className="block text-sm font-medium">
              Address line 1
            </label>
            <input
              id="addressLine1"
              type="text"
              placeholder="Flat / House no., Building, Street"
              className={fieldClass}
              {...addressForm.register('addressLine1')}
            />
            {addressForm.formState.errors.addressLine1 && (
              <p className="mt-1 text-xs text-destructive">
                {addressForm.formState.errors.addressLine1.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="addressLine2" className="block text-sm font-medium">
              Address line 2 <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <input
              id="addressLine2"
              type="text"
              placeholder="Locality / Area / Landmark"
              className={fieldClass}
              {...addressForm.register('addressLine2')}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="city" className="block text-sm font-medium">
                City
              </label>
              <input
                id="city"
                type="text"
                placeholder="Mumbai"
                className={fieldClass}
                {...addressForm.register('city')}
              />
              {addressForm.formState.errors.city && (
                <p className="mt-1 text-xs text-destructive">
                  {addressForm.formState.errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="state" className="block text-sm font-medium">
                State
              </label>
              <select id="state" className={fieldClass} {...addressForm.register('state')}>
                <option value="">Select…</option>
                {indianStates.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {addressForm.formState.errors.state && (
                <p className="mt-1 text-xs text-destructive">
                  {addressForm.formState.errors.state.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="pincode" className="block text-sm font-medium">
                Pincode
              </label>
              <input
                id="pincode"
                type="text"
                inputMode="numeric"
                placeholder="400001"
                className={fieldClass}
                {...addressForm.register('pincode')}
              />
              {addressForm.formState.errors.pincode && (
                <p className="mt-1 text-xs text-destructive">
                  {addressForm.formState.errors.pincode.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex flex-1 items-center justify-center rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={addressForm.formState.isSubmitting}
              className="inline-flex flex-[2] items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {addressForm.formState.isSubmitting ? 'Saving…' : 'Complete setup'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
