'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { resendVerification } from '@/lib/api/auth'
import { Mail } from 'lucide-react'

const COOLDOWN_SECONDS = 60

interface VerifyViewProps {
  email: string
}

export function VerifyView({ email }: VerifyViewProps) {
  const [cooldown, setCooldown] = useState(0)
  const [sending, setSending] = useState(false)
  const [resendCount, setResendCount] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return
    const id = setInterval(() => setCooldown((c) => c - 1), 1000)
    return () => clearInterval(id)
  }, [cooldown])

  async function handleResend() {
    if (cooldown > 0 || sending) return
    setSending(true)
    try {
      await resendVerification(email)
      setResendCount((n) => n + 1)
      setCooldown(COOLDOWN_SECONDS)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="rounded-xl border bg-card p-8 shadow-sm">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
          <Mail size={28} className="text-accent" />
        </div>

        <h1 className="font-display text-2xl font-bold text-primary">Verify your email</h1>

        <p className="text-sm text-muted-foreground">
          We sent a confirmation link to{' '}
          <span className="font-medium text-foreground">{email}</span>. Click the link to activate
          your account.
        </p>

        <p className="text-xs text-muted-foreground/70">
          Check your spam folder if it does not arrive within a few minutes.
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <button
          onClick={handleResend}
          disabled={cooldown > 0 || sending}
          className="text-sm font-medium text-accent hover:underline disabled:cursor-not-allowed disabled:opacity-50"
        >
          {sending
            ? 'Sending…'
            : cooldown > 0
              ? `Resend in ${cooldown}s`
              : resendCount > 0
                ? 'Resend again'
                : 'Resend email'}
        </button>

        <Link href="/login" className="text-sm text-muted-foreground hover:underline">
          Back to sign in
        </Link>
      </div>
    </div>
  )
}
