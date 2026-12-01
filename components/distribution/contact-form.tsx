'use client'

import { useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SITE } from '@/lib/site'
import { INDUSTRY_OPTIONS, INTEREST_OPTIONS, REFERRAL_OPTIONS } from '@/lib/contact-options'
import { TechLabel } from '@/components/intel/primitives'

const fieldClass =
  'h-12 w-full rounded-[4px] border border-background/25 bg-ink px-4 text-[15.5px] text-background placeholder:text-background/40 transition-colors focus:border-background focus:outline-none aria-[invalid=true]:border-destructive'

type Errors = Partial<Record<'name' | 'email' | 'firm' | 'industry' | 'referral' | 'referralOther', string>>

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [submitError, setSubmitError] = useState('')
  const [referral, setReferral] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const next: Errors = {}
    if (!get('name')) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('email'))) next.email = 'Please enter a valid work email.'
    if (!get('firm')) next.firm = 'Please enter your firm or company.'
    if (!get('industry')) next.industry = 'Please choose an industry.'
    if (!get('referral')) next.referral = 'Please tell us how you heard about us.'
    if (get('referral') === 'Other' && !get('referralOther')) next.referralOther = 'Please tell us where.'
    setErrors(next)
    setSubmitError('')
    if (Object.keys(next).length) {
      const first = form.querySelector<HTMLElement>(`#${Object.keys(next)[0]}`)
      first?.focus()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('name'),
          email: get('email'),
          firm: get('firm'),
          website: get('website'),
          industry: get('industry'),
          interests: data.getAll('interests').map(String),
          referral: get('referral'),
          referralOther: get('referralOther'),
          message: get('message'),
          company_url: get('company_url'),
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'We could not send your message.')
      setStatus('sent')
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'We could not send your message.')
      setStatus('idle')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="surface-teal on-dark flex flex-col gap-5 rounded-[4px] p-8 md:p-10">
        <span className="flex size-10 items-center justify-center rounded-full bg-signal text-ink">
          <Check aria-hidden="true" className="size-5" />
        </span>
        <h2 className="text-[28px] font-medium tracking-tight text-background">Thank you. We have your details.</h2>
        <p className="text-pretty text-[16px] leading-relaxed text-background/70">
          Someone from Soinix will reply within two business days. If it is urgent, write to us at{' '}
          <a href={`mailto:${SITE.email}`} className="text-signal underline underline-offset-4">
            {SITE.email}
          </a>
          .
        </p>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6 rounded-[4px] border border-background/15 bg-ink/70 p-6 md:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
        </Field>
        <Field id="email" label="Work email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
        </Field>
        <Field id="firm" label="Firm or company" error={errors.firm}>
          <input id="firm" name="firm" autoComplete="organization" className={fieldClass} aria-invalid={!!errors.firm} aria-describedby={errors.firm ? 'firm-error' : undefined} />
        </Field>
        <Field id="website" label="Website" optional>
          <input id="website" name="website" type="url" autoComplete="url" placeholder="https://" className={fieldClass} />
        </Field>
      </div>

      <Field id="industry" label="Industry" error={errors.industry}>
        <select id="industry" name="industry" defaultValue="" className={cn(fieldClass, 'appearance-none')} aria-invalid={!!errors.industry} aria-describedby={errors.industry ? 'industry-error' : undefined}>
          <option value="" disabled>
            Select an industry
          </option>
          {INDUSTRY_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-[14px] font-medium text-background">
          Interested in <span className="font-normal text-background/50">(optional)</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {INTEREST_OPTIONS.map((o) => (
            <label key={o} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[4px] border border-background/20 px-4 text-[15px] text-background transition-colors has-[:checked]:border-background has-[:checked]:bg-background/[0.06]">
              <input type="checkbox" name="interests" value={o} className="size-4 accent-[var(--background)]" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="message" label="Where do you want to grow?" optional>
        <textarea id="message" name="message" rows={5} className={cn(fieldClass, 'h-auto py-3 leading-relaxed')} placeholder="Your market, ideal clients and what you have tried so far." />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="referral" label="How did you hear about us?" error={errors.referral}>
          <select
            id="referral"
            name="referral"
            value={referral}
            onChange={(e) => setReferral(e.target.value)}
            required
            className={cn(fieldClass, 'appearance-none')}
            aria-invalid={!!errors.referral}
            aria-describedby={errors.referral ? 'referral-error' : undefined}
          >
            <option value="" disabled>
              Select an option
            </option>
            {REFERRAL_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        {referral === 'Other' ? (
          <Field id="referralOther" label="Where did you hear about us?" error={errors.referralOther}>
            <input
              id="referralOther"
              name="referralOther"
              className={fieldClass}
              aria-invalid={!!errors.referralOther}
              aria-describedby={errors.referralOther ? 'referralOther-error' : undefined}
            />
          </Field>
        ) : null}
      </div>

      <div aria-hidden="true" className="sr-only">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" />
      </div>

      {submitError ? (
        <p role="alert" className="rounded-[4px] border border-destructive/60 px-4 py-3 text-[14.5px] text-destructive">
          {submitError} You can also email us at{' '}
          <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
            {SITE.email}
          </a>
          .
        </p>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-background/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <TechLabel>We reply within two business days.</TechLabel>
        <button
          type="submit"
          disabled={sending}
          className="group/btn inline-flex h-12 items-center justify-center gap-2.5 rounded-[4px] bg-background px-6 text-[15px] font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {sending ? 'Sending...' : 'Send to Soinix'}
          {sending ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/btn:translate-x-1" />
          )}
        </button>
      </div>
    </form>
  )
}

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium text-background">
        {label} {optional ? <span className="font-normal text-background/50">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-[13.5px] text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
