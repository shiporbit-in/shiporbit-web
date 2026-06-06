import { apiPost } from '@/lib/api-client'

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === 'true'

function delay(ms = 900) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

export interface OnboardingPayload {
  storeName: string
  businessType: string
  gst: string
  pickupContact: string
  pickupPhone: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  pincode: string
}

export async function submitOnboarding(payload: OnboardingPayload): Promise<void> {
  if (USE_MOCKS) {
    await delay()
    return
  }
  return apiPost('/onboarding', payload)
}
