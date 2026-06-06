import type { Metadata } from 'next'
import { OnboardingWizard } from '@/components/dashboard/onboarding-wizard'

export const metadata: Metadata = {
  title: 'Set up your account — ShipOrbit',
  description: 'Complete your store and pickup address details to start shipping.',
}

export default function OnboardingPage() {
  return (
    <div className="py-4">
      <OnboardingWizard />
    </div>
  )
}
