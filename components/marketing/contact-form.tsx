'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { resolver } from '@/lib/validation'
import { CheckCircle2, Send } from 'lucide-react'

const ContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type ContactValues = z.infer<typeof ContactSchema>

const subjects = [
  { value: 'general', label: 'General inquiry' },
  { value: 'enterprise', label: 'Enterprise pricing' },
  { value: 'partnership', label: 'Carrier partnership' },
  { value: 'support', label: 'Technical support' },
  { value: 'press', label: 'Press & media' },
]

const fieldClass =
  'mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:opacity-50'

function simulateDelay() {
  return new Promise<void>((resolve) => setTimeout(resolve, 700))
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [senderName, setSenderName] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: resolver(ContactSchema) })

  async function onSubmit(data: ContactValues) {
    await simulateDelay()
    setSenderName(data.name.split(' ')[0] ?? data.name)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-status-delivered/10">
          <CheckCircle2 size={28} className="text-status-delivered" />
        </div>
        <h3 className="font-display text-xl font-bold text-primary">Message received!</h3>
        <p className="text-muted-foreground">
          Thanks {senderName}, we will get back to you within 24 business hours.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          className={fieldClass}
          {...register('name')}
        />
        {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
      </div>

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

      <div>
        <label htmlFor="subject" className="block text-sm font-medium">
          Subject
        </label>
        <select id="subject" className={fieldClass} {...register('subject')}>
          <option value="">Select a subject…</option>
          {subjects.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us what you need…"
          className={`${fieldClass} resize-none`}
          {...register('message')}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {isSubmitting ? (
          'Sending…'
        ) : (
          <>
            Send message <Send size={14} />
          </>
        )}
      </button>
    </form>
  )
}
