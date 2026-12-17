'use client'

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  OPEN_PREFERENCES_EVENT,
  applyConsent,
  getConsentSnapshot,
  getServerConsentSnapshot,
  subscribeToConsent,
  type ConsentChoices,
} from '@/lib/consent'

const ALL_GRANTED: ConsentChoices = { analytics: true, marketing: true }
const ALL_DENIED: ConsentChoices = { analytics: false, marketing: false }

const buttonBase =
  'inline-flex h-11 items-center justify-center rounded-lg px-4 text-[14.5px] font-medium transition-colors'

export function ConsentManager() {
  const consent = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, getServerConsentSnapshot)
  const [preferencesOpen, setPreferencesOpen] = useState(false)

  useEffect(() => {
    const open = () => setPreferencesOpen(true)
    window.addEventListener(OPEN_PREFERENCES_EVENT, open)
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, open)
  }, [])

  return (
    <>
      {consent === null && !preferencesOpen && (
        <ConsentBanner
          onAcceptAll={() => applyConsent(ALL_GRANTED)}
          onRejectAll={() => applyConsent(ALL_DENIED)}
          onManage={() => setPreferencesOpen(true)}
        />
      )}
      {preferencesOpen && (
        <PreferencesDialog initial={consent ?? ALL_DENIED} onClosed={() => setPreferencesOpen(false)} />
      )}
    </>
  )
}

function ConsentBanner({
  onAcceptAll,
  onRejectAll,
  onManage,
}: {
  onAcceptAll: () => void
  onRejectAll: () => void
  onManage: () => void
}) {
  const headingId = useId()
  return (
    <section
      aria-labelledby={headingId}
      className="fixed inset-x-3 bottom-3 z-[90] animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[26rem]"
    >
      <div className="on-dark flex flex-col gap-5 rounded-xl border border-background/10 bg-ink p-5 text-background shadow-2xl sm:p-6">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">Cookies</p>
          <h2 id={headingId} className="text-pretty text-lg font-medium">
            Your privacy, your choice
          </h2>
          <p className="text-pretty text-sm leading-relaxed text-background/70">
            We use strictly necessary cookies to run this site. With your permission, we would also use
            analytics cookies to understand how the site is used and marketing cookies to measure our
            campaigns.{' '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-background">
              Privacy policy
            </Link>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={onRejectAll} className={cn(buttonBase, 'bg-background text-ink hover:bg-signal')}>
            Reject All
          </button>
          <button type="button" onClick={onAcceptAll} className={cn(buttonBase, 'bg-background text-ink hover:bg-signal')}>
            Accept All
          </button>
          <button
            type="button"
            onClick={onManage}
            className={cn(buttonBase, 'col-span-2 border border-background/25 text-background hover:bg-background/10')}
          >
            Manage Preferences
          </button>
        </div>
      </div>
    </section>
  )
}

const CATEGORIES = [
  {
    key: 'necessary',
    title: 'Strictly necessary',
    description:
      'Required for the site to work and to remember your cookie choices. These cannot be switched off.',
  },
  {
    key: 'analytics',
    title: 'Analytics',
    description: 'Help us understand which pages are visited and how the site performs, through Google Analytics.',
  },
  {
    key: 'marketing',
    title: 'Marketing',
    description:
      'Measure and personalise our advertising on platforms such as Google Ads, Meta and LinkedIn.',
  },
] as const

function PreferencesDialog({ initial, onClosed }: { initial: ConsentChoices; onClosed: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [choices, setChoices] = useState<ConsentChoices>(initial)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const save = (next: ConsentChoices) => {
    applyConsent(next)
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClosed}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-xl bg-background text-foreground shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-6 p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">Cookie preferences</p>
            <h2 id={titleId} className="text-balance text-xl font-medium">
              Choose what we can use
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              You can change these choices at any time from the Cookie Preferences link in the footer.
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="-mr-2 -mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">Close cookie preferences</span>
          </button>
        </div>

        <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
          {CATEGORIES.map((category) => {
            const locked = category.key === 'necessary'
            const checked = locked ? true : choices[category.key]
            const labelId = `${titleId}-${category.key}`
            const descriptionId = `${labelId}-description`
            return (
              <li key={category.key} className="flex items-start justify-between gap-5 p-4">
                <div className="flex flex-col gap-1">
                  <p id={labelId} className="text-[15px] font-medium">
                    {category.title}
                  </p>
                  <p id={descriptionId} className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5 pt-0.5">
                  <ConsentSwitch
                    checked={checked}
                    disabled={locked}
                    labelledBy={labelId}
                    describedBy={descriptionId}
                    onChange={(value) =>
                      !locked && setChoices((current) => ({ ...current, [category.key]: value }))
                    }
                  />
                  {locked && <span className="text-xs text-muted-foreground">Always active</span>}
                </div>
              </li>
            )
          })}
        </ul>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => save(ALL_DENIED)}
            className={cn(buttonBase, 'border border-border text-foreground hover:bg-muted')}
          >
            Reject All
          </button>
          <button
            type="button"
            onClick={() => save(choices)}
            className={cn(buttonBase, 'border border-border text-foreground hover:bg-muted')}
          >
            Save Preferences
          </button>
          <button
            type="button"
            onClick={() => save(ALL_GRANTED)}
            className={cn(buttonBase, 'border border-border text-foreground hover:bg-muted')}
          >
            Accept All
          </button>
        </div>
      </div>
    </dialog>
  )
}

function ConsentSwitch({
  checked,
  disabled,
  labelledBy,
  describedBy,
  onChange,
}: {
  checked: boolean
  disabled: boolean
  labelledBy: string
  describedBy: string
  onChange: (value: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-60',
        checked ? 'bg-brand' : 'bg-muted-foreground/35',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-5 rounded-full bg-background shadow-sm transition-transform motion-reduce:transition-none',
          checked ? 'translate-x-5.5' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}
