import type { Metadata } from 'next'
import { SignupForm } from '@/components/auth/signup-form'

export const metadata: Metadata = {
  title: 'Create account — ShipOrbit',
  description: 'Sign up for ShipOrbit and start shipping smarter.',
}

export default function SignupPage() {
  return <SignupForm />
}
