'use client'

import { OPEN_PREFERENCES_EVENT } from '@/lib/consent'

export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
      className={className}
    >
      Cookie Preferences
    </button>
  )
}
