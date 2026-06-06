import { apiGet } from '@/lib/api-client'
import { mockWallet } from '@/lib/mock-data'
import type { Wallet } from '@/types'

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === 'true'

function delay(ms = 500) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

export async function getWallet(): Promise<Wallet> {
  if (USE_MOCKS) {
    await delay()
    return mockWallet
  }
  return apiGet<Wallet>('/wallet')
}
