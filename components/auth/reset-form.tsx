'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Link from 'next/link'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { requestPasswordReset } from '@/lib/api/auth'
import { MailCheck } from 'lucide-react'

const ResetSchema = z.object({
  email: z.string().email('Enter a valid email address'),
})

type ResetValues = z.infer<typeof ResetSchema>

const fieldClass =
  'mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50'

export function ResetForm() {
  const [sentTo, setSentTo] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetValues>({ resolver: resolver(ResetSchema) })

  async function onSubmit(data: ResetValues) {
    await requestPasswordReset(data.email)
    setSentTo(data.email)
  }

  if (sentTo) {
    return (
      <div className="rounded-xl border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
            <MailCheck size={28} className="text-accent" />
          </div>
          <h1 className="font-display text-2xl font-bold text-primary">Check your inbox</h1>
          <p className="text-sm text-muted-foreground">
            If <span className="font-medium text-foreground">{sentTo}</span> is registered, you will
            receive a reset link within a few minutes.
          </p>
          <p className="text-xs text-muted-foreground/70">
            Check your spam folder if it does not arrive.
          </p>
        </div>
        <div className="mt-8 text-center">
          <Link href="/login" className="text-sm font-medium text-accent hover:underline">
            Back to sign in
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border bg-card p-8 shadow-sm">
      <h1 className="font-display text-2xl font-bold text-primary">Reset your password</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter your email and we will send you a reset link.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@yourstore.com"
            className={fieldClass}
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {isSubmitting ? 'Sending…' : 'Send reset link'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Remembered it?{' '}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
