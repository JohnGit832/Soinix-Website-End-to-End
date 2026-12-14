'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { track } from '@vercel/analytics'
import { ArrowDown, Check, Copy, Download, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 2000)
        } catch {
          setCopied(false)
        }
      }}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] px-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-background/70 transition-colors hover:bg-background/10 hover:text-background"
    >
      {copied ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}

const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const

function readAttribution() {
  const params = new URLSearchParams(window.location.search)
  const out: Record<string, string> = {}
  for (const k of ATTRIBUTION_KEYS) {
    const v = params.get(k)
    if (v) out[k] = v
  }
  if (document.referrer) out.referrer = document.referrer
  out.landing = window.location.pathname
  return out
}

type GateState =
  | { status: 'idle' }
  | { status: 'sending' }
  | { status: 'done'; emailed: boolean; downloadUrl?: string }
  | { status: 'error'; message: string; field?: 'email' }

export function ResourceGate({
  resource,
  asset,
  ctaLabel,
  format,
}: {
  resource: string
  asset: string
  ctaLabel: string
  format: string
}) {
  const id = useId()
  const [state, setState] = useState<GateState>({ status: 'idle' })
  const [requestId] = useState(() => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : ''))

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state.status === 'sending') return
    const form = new FormData(e.currentTarget)
    setState({ status: 'sending' })
    track('resource_form_submit', { resource, asset })
    try {
      const res = await fetch('/api/resources/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resource,
          asset,
          requestId,
          email: form.get('email'),
          firstName: form.get('firstName'),
          consent: form.get('consent') === 'on',
          company_url: form.get('company_url'),
          attribution: readAttribution(),
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string; field?: 'email'; emailed?: boolean; downloadUrl?: string }
      if (!res.ok) {
        setState({ status: 'error', message: data.error ?? 'Something went wrong. Please try again.', field: data.field })
        return
      }
      track('resource_form_success', { resource, asset, emailed: Boolean(data.emailed) })
      setState({ status: 'done', emailed: Boolean(data.emailed), downloadUrl: data.downloadUrl })
    } catch {
      setState({ status: 'error', message: 'We could not reach the server. Check your connection and try again.' })
    }
  }

  if (state.status === 'done') {
    return (
      <div role="status" className="flex flex-col gap-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-signal text-ink">
            <Check aria-hidden="true" className="size-4" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-[18px] font-medium text-background">Your guide is ready.</p>
            <p className="text-pretty text-[15px] leading-relaxed text-background/75">
              {state.emailed
                ? 'We also sent a copy to your inbox. The link stays valid for 7 days.'
                : 'Download it below. If you do not see our email, the link here works the same way.'}
            </p>
          </div>
        </div>
        {state.downloadUrl ? (
          <a
            href={state.downloadUrl}
            onClick={() => track('resource_download_click', { resource, asset })}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-signal px-5 text-[15px] font-medium text-ink transition-opacity hover:opacity-90"
          >
            <Download aria-hidden="true" className="size-4" />
            Download the {format}
          </a>
        ) : null}
      </div>
    )
  }

  const sending = state.status === 'sending'
  const emailError = state.status === 'error' && state.field === 'email'

  return (
    <form onSubmit={onSubmit} noValidate={false} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-name`} className="text-[13px] font-medium text-background/85">
            First name <span className="font-normal text-background/55">(optional)</span>
          </label>
          <input
            id={`${id}-name`}
            name="firstName"
            type="text"
            autoComplete="given-name"
            maxLength={80}
            className="h-12 rounded-[4px] border border-background/30 bg-transparent px-4 text-[15px] text-background placeholder:text-background/45 focus:border-signal focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-email`} className="text-[13px] font-medium text-background/85">
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            aria-invalid={emailError || undefined}
            aria-describedby={emailError ? `${id}-error` : undefined}
            className={cn(
              'h-12 rounded-[4px] border bg-transparent px-4 text-[15px] text-background placeholder:text-background/45 focus:border-signal focus:outline-none',
              emailError ? 'border-signal' : 'border-background/30',
            )}
          />
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-hp`}>Company website</label>
        <input id={`${id}-hp`} name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label htmlFor={`${id}-consent`} className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-background/75">
        <input id={`${id}-consent`} name="consent" type="checkbox" className="mt-1 size-4 shrink-0 accent-[#acff5f]" />
        Also send me new free AI resources from Soinix. Unsubscribe anytime.
      </label>

      {state.status === 'error' ? (
        <p id={`${id}-error`} role="alert" className="text-[14px] font-medium text-signal">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-signal px-5 text-[15px] font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-70"
      >
        {sending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <ArrowDown aria-hidden="true" className="size-4" />}
        {sending ? 'Preparing your link' : ctaLabel}
      </button>
      <p className="text-[12.5px] leading-relaxed text-background/55">
        {"We'll email you the download link. We only use your email to send the file"}
        {', plus new resources if you opt in. '}
        <Link href="/contact" className="underline underline-offset-2 hover:text-background">Questions?</Link>
      </p>
    </form>
  )
}
