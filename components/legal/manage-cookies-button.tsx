'use client'

import { SlidersHorizontal } from 'lucide-react'
import { OPEN_PREFERENCES_EVENT } from '@/lib/consent'
import { cn } from '@/lib/utils'

export function ManageCookiesButton({ variant = 'primary' }: { variant?: 'primary' | 'secondary' }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
      className={cn(
        'inline-flex h-11 items-center gap-2 rounded-[4px] px-5 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        variant === 'primary'
          ? 'bg-brand text-background hover:bg-brand-deep'
          : 'border border-line bg-background text-ink hover:border-ink/40',
      )}
    >
      <SlidersHorizontal aria-hidden="true" className="size-4" />
      Manage Cookie Preferences
    </button>
  )
}
