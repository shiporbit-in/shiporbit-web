import type { Metadata } from 'next'
import { VerifyView } from '@/components/auth/verify-view'

export const metadata: Metadata = {
  title: 'Verify your email — ShipOrbit',
  description: 'Check your inbox to confirm your ShipOrbit account.',
}

interface Props {
  searchParams: Promise<{ email?: string }>
}

export default async function VerifyPage({ searchParams }: Props) {
  const { email = '' } = await searchParams
  return <VerifyView email={decodeURIComponent(email)} />
}
