'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { track } from '@vercel/analytics'
import { Check, Copy, Download, Loader2 } from 'lucide-react'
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

export function DownloadButton({
  resource,
  asset,
  href,
  label,
  downloadName,
  variant = 'signal',
  className,
}: {
  resource: string
  asset: string
  href: string
  label: string
  downloadName?: string
  variant?: 'signal' | 'light'
  className?: string
}) {
  const sameOrigin = href.startsWith('/')
  return (
    <a
      href={href}
      {...(sameOrigin ? { download: downloadName ?? true } : { rel: 'noopener' })}
      onClick={() => track('resource_download_click', { resource, asset })}
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] px-6 text-[15px] font-medium transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal',
        variant === 'signal' ? 'bg-signal text-ink' : 'bg-background text-ink',
        className,
      )}
    >
      <Download aria-hidden="true" className="size-4" />
      {label}
    </a>
  )
}

// Google Drive serves the file with Content-Disposition: attachment, so a same-tab
// navigation downloads it without leaving the page (and avoids popup blockers after the async submit).
function startDownload(url: string) {
  const link = document.createElement('a')
  link.href = url
  if (url.startsWith('/')) link.download = ''
  else link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

type DeliveryState =
  | { status: 'idle' }
  | { status: 'sending' }
  | { status: 'done'; emailed: boolean; downloadUrl?: string }
  | { status: 'error'; message: string; field?: 'email' }

export function EmailDelivery({ resource, asset }: { resource: string; asset: string }) {
  const id = useId()
  const [state, setState] = useState<DeliveryState>({ status: 'idle' })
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
      if (data.downloadUrl) startDownload(data.downloadUrl)
    } catch {
      setState({ status: 'error', message: 'We could not reach the server. Check your connection and try again.' })
    }
  }

  if (state.status === 'done') {
    return (
      <div role="status" className="flex items-start gap-3">
        <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-signal text-ink">
          <Check aria-hidden="true" className="size-4" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-[17px] font-medium text-background">{state.emailed ? 'Check your inbox.' : 'Your guide is ready.'}</p>
          <p className="text-pretty text-[15px] leading-relaxed text-background/75">
            {state.emailed ? 'The guide is on its way to your inbox. ' : 'We could not send the email just now. '}
            {state.downloadUrl ? 'Your download has started. If it did not, use the button below.' : null}
          </p>
          {state.downloadUrl ? (
            <DownloadButton
              resource={resource}
              asset={asset}
              href={state.downloadUrl}
              label="Download the PDF"
              className="mt-3 self-start"
            />
          ) : null}
        </div>
      </div>
    )
  }

  const sending = state.status === 'sending'
  const emailError = state.status === 'error' && state.field === 'email'

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Your email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          placeholder="Your email address"
          aria-invalid={emailError || undefined}
          aria-describedby={emailError ? `${id}-error` : undefined}
          className={cn(
            'h-12 min-w-0 flex-1 rounded-[4px] border bg-transparent px-4 text-[15px] text-background placeholder:text-background/50 focus:border-signal focus:outline-none',
            emailError ? 'border-signal' : 'border-background/30',
          )}
        />
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[4px] border border-background/40 px-5 text-[15px] font-medium text-background transition-colors hover:border-background hover:bg-background/10 disabled:opacity-70"
        >
          {sending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : null}
          {sending ? 'Sending' : 'Send me the guide'}
        </button>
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

      <p className="text-[12.5px] leading-relaxed text-background/55">
        {'We only use your email to send the guide, plus new resources if you opt in. '}
        <Link href="/contact" className="underline underline-offset-2 hover:text-background">Questions?</Link>
      </p>
    </form>
  )
}
