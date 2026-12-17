export const CONSENT_COOKIE = 'soinix_consent'
/** Bump to re-prompt every visitor, e.g. after adding a new category or vendor. */
export const CONSENT_VERSION = 1
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180
export const OPEN_PREFERENCES_EVENT = 'soinix:open-cookie-preferences'

export type ConsentChoices = { analytics: boolean; marketing: boolean }
export type StoredConsent = ConsentChoices & { updatedAt: number }

type GoogleConsentState = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    __soinixLoadGtm?: () => void
    __soinixGtmLoaded?: boolean
  }
}

/**
 * First-party tracking cookies set by tags that GTM may load. Third-party cookies (doubleclick.net,
 * facebook.com, linkedin.com) cannot be removed by this site.
 */
const ANALYTICS_COOKIES = [/^_ga$/, /^_ga_/, /^_gid$/, /^_gat/]
const MARKETING_COOKIES = [/^_gcl_/, /^_gac_/, /^_fbp$/, /^_fbc$/, /^li_fat_id$/, /^_uetsid$/, /^_uetvid$/]

function state(granted: boolean): GoogleConsentState {
  return granted ? 'granted' : 'denied'
}

export function toGoogleConsent({ analytics, marketing }: ConsentChoices) {
  return {
    analytics_storage: state(analytics),
    ad_storage: state(marketing),
    ad_user_data: state(marketing),
    ad_personalization: state(marketing),
  }
}

function readStoredConsent(): StoredConsent | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`))
  if (!match) return null
  try {
    const parsed = JSON.parse(decodeURIComponent(match[1]))
    if (parsed?.v !== CONSENT_VERSION) return null
    return { analytics: parsed.a === 1, marketing: parsed.m === 1, updatedAt: Number(parsed.t) || 0 }
  } catch {
    return null
  }
}

function writeStoredConsent(choices: ConsentChoices): StoredConsent {
  const stored: StoredConsent = { ...choices, updatedAt: Date.now() }
  const value = encodeURIComponent(
    JSON.stringify({ v: CONSENT_VERSION, a: choices.analytics ? 1 : 0, m: choices.marketing ? 1 : 0, t: stored.updatedAt }),
  )
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`
  return stored
}

function cookieDomains() {
  const parts = location.hostname.split('.')
  const domains: (string | null)[] = [null]
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join('.')
    domains.push(domain, `.${domain}`)
  }
  return domains
}

function clearCookies(patterns: RegExp[]) {
  const names = document.cookie
    .split('; ')
    .map((pair) => pair.split('=')[0])
    .filter((name) => patterns.some((pattern) => pattern.test(name)))
  for (const name of names) {
    for (const domain of cookieDomains()) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}`
    }
  }
}

let cachedConsent: StoredConsent | null | undefined
const listeners = new Set<() => void>()

export function subscribeToConsent(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getConsentSnapshot() {
  if (cachedConsent === undefined) cachedConsent = readStoredConsent()
  return cachedConsent
}

/** `undefined` during SSR and hydration, so the banner never flashes for returning visitors. */
export function getServerConsentSnapshot(): StoredConsent | null | undefined {
  return undefined
}

export function applyConsent(choices: ConsentChoices) {
  const previous = getConsentSnapshot()
  cachedConsent = writeStoredConsent(choices)

  const googleConsent = toGoogleConsent(choices)
  window.dataLayer = window.dataLayer || []
  const gtag =
    window.gtag ??
    function () {
      // eslint-disable-next-line prefer-rest-params -- gtag requires the Arguments object
      window.dataLayer!.push(arguments)
    }
  gtag('consent', 'update', googleConsent)
  window.dataLayer.push({
    event: 'consent_update',
    consent_analytics: googleConsent.analytics_storage,
    consent_marketing: googleConsent.ad_storage,
  })

  if (!choices.analytics) clearCookies(ANALYTICS_COOKIES)
  if (!choices.marketing) clearCookies(MARKETING_COOKIES)

  const withdrew =
    (previous?.analytics && !choices.analytics) || (previous?.marketing && !choices.marketing)

  listeners.forEach((listener) => listener())

  if (withdrew && window.__soinixGtmLoaded) {
    // Tags already running in this page (e.g. a Meta Pixel) cannot be unloaded, so start a clean page
    // that only loads what the new choices allow.
    window.location.reload()
    return
  }
  if (choices.analytics || choices.marketing) window.__soinixLoadGtm?.()
}
