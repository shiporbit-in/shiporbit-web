import type { Metadata } from 'next'
import { ResetForm } from '@/components/auth/reset-form'

export const metadata: Metadata = {
  title: 'Reset password — ShipOrbit',
  description: 'Reset your ShipOrbit account password.',
}

export default function ResetPage() {
  return <ResetForm />
}
