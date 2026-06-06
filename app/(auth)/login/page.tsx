import type { Metadata } from 'next'
import { LoginForm } from '@/components/auth/login-form'

export const metadata: Metadata = {
  title: 'Sign in — ShipOrbit',
  description: 'Sign in to your ShipOrbit account.',
}

export default function LoginPage() {
  return <LoginForm />
}
