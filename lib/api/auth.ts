import { apiPost } from '@/lib/api-client'
import { mockUser } from '@/lib/mock-data'
import type { User } from '@/types'

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === 'true'

function delay(ms = 700) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

export async function login(email: string, password: string): Promise<User> {
  if (USE_MOCKS) {
    await delay()
    if (password.length < 8) throw new Error('Invalid credentials')
    return { ...mockUser, email }
  }
  return apiPost<User>('/auth/login', { email, password })
}

export async function signup(name: string, email: string, password: string): Promise<User> {
  if (USE_MOCKS) {
    await delay()
    return { ...mockUser, name, email }
  }
  return apiPost<User>('/auth/signup', { name, email, password })
}

export async function requestPasswordReset(email: string): Promise<void> {
  if (USE_MOCKS) {
    await delay()
    return
  }
  return apiPost('/auth/reset-password/request', { email })
}

export async function resendVerification(email: string): Promise<void> {
  if (USE_MOCKS) {
    await delay()
    return
  }
  return apiPost('/auth/verify/resend', { email })
}

export async function logout(): Promise<void> {
  if (USE_MOCKS) {
    await delay(300)
    return
  }
  return apiPost('/auth/logout', {})
}
