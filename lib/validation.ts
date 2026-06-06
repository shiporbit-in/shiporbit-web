import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// Re-export for consistent import path across the project.
// Usage: useForm({ resolver: resolver(MySchema) })
export { zodResolver as resolver }
export { z }

// ── Reusable field schemas ─────────────────────────────────────────────────────

const pincode = z.string().regex(/^\d{6}$/, 'Must be a 6-digit pincode')
const phone = z.string().regex(/^[6-9]\d{9}$/, 'Must be a valid 10-digit mobile number')

// ── Shared schemas ─────────────────────────────────────────────────────────────

export const AddressSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone,
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  line1: z.string().min(5, 'Address line 1 is required'),
  line2: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode,
  country: z.string().default('India'),
})

export const QuoteRequestSchema = z.object({
  originPincode: pincode,
  destinationPincode: pincode,
  weight: z.coerce.number().int().min(1, 'Weight must be at least 1 g').max(100_000, 'Max 100 kg'),
  paymentMode: z.enum(['prepaid', 'cod']),
  declaredValue: z.coerce.number().min(1, 'Declared value is required'),
  dimensions: z
    .object({
      length: z.coerce.number().positive(),
      width: z.coerce.number().positive(),
      height: z.coerce.number().positive(),
    })
    .optional(),
})

export type AddressFormValues = z.infer<typeof AddressSchema>
export type QuoteRequestFormValues = z.infer<typeof QuoteRequestSchema>
