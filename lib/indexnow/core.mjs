import { createHash } from 'node:crypto'
import {
  EXCLUDED_PREFIXES,
  INDEXNOW_ENDPOINT,
  MASS_REMOVAL_MIN,
  MASS_REMOVAL_RATIO,
  MAX_PENDING_ATTEMPTS,
  MAX_REQUEST_ATTEMPTS,
  MAX_URLS_PER_REQUEST,
} from './config.mjs'

export const STATE_VERSION = 1

/**
 * Canonical absolute URL on the site origin, or null if it must never be submitted:
 * other hosts, non-HTTPS, credentials or ports, and excluded prefixes. Query strings
 * (tracking parameters) and fragments are dropped; trailing and duplicate slashes are removed.
 */
export function normalizeUrl(input, origin) {
  if (typeof input !== 'string' || !input.trim()) return null
  let url
  try {
    url = new URL(input.trim(), origin)
  } catch {
    return null
  }
  const site = new URL(origin)
  if (url.protocol !== site.protocol || url.host !== site.host) return null
  if (url.username || url.password || url.port) return null
  let path = url.pathname.replace(/\/{2,}/g, '/')
  if (path.length > 1) path = path.replace(/\/+$/, '')
  if (EXCLUDED_PREFIXES.some((prefix) => path === prefix.slice(0, -1) || path.startsWith(prefix))) return null
  return path === '/' ? site.origin : `${site.origin}${path}`
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(point) ? String.fromCodePoint(point) : match
    }
    return ENTITIES[code.toLowerCase()] ?? match
  })
}

export function parseSitemap(xml) {
  return [...xml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)].map((m) => decodeEntities(m[1]))
}

function parseAttributes(tag) {
  const attrs = {}
  const body = tag.replace(/^<\s*[a-z0-9-]+/i, '').replace(/\/?>$/, '')
  for (const m of body.matchAll(/([^\s=/"'>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    attrs[m[1].toLowerCase()] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? '')
  }
  return attrs
}

function visibleText(fragment) {
  const stripped = fragment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
  return decodeEntities(stripped).replace(/\s+/g, ' ').trim()
}

/**
 * The parts of a page that matter to search engines. Scripts, styles, nonces, build
 * hashes and everything outside <main> (header, footer, consent banner) are ignored, so
 * a redeploy without content changes produces the same fingerprint.
 */
export function extractPageSignals(html) {
  let robots = ''
  let description = ''
  let canonical = ''
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = parseAttributes(tag)
    const name = (attrs.name ?? '').toLowerCase()
    if (name === 'robots') robots = attrs.content ?? ''
    if (name === 'description') description = attrs.content ?? ''
  }
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    const attrs = parseAttributes(tag)
    if ((attrs.rel ?? '').toLowerCase().split(/\s+/).includes('canonical')) {
      canonical = attrs.href ?? ''
      break
    }
  }
  const title = visibleText(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '')
  const structuredData = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(
    (m) => {
      try {
        return JSON.stringify(JSON.parse(m[1]))
      } catch {
        return m[1].trim()
      }
    },
  )
  const start = html.search(/<main\b/i)
  const end = html.toLowerCase().lastIndexOf('</main>')
  const body = start !== -1 && end > start ? html.slice(start, end) : (html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html)
  return { title, description: description.trim(), canonical: canonical.trim(), robots: robots.trim(), structuredData, text: visibleText(body) }
}

export function fingerprint(signals) {
  const { title, description, canonical, robots, structuredData, text } = signals
  return createHash('sha256').update(JSON.stringify({ title, description, canonical, robots, structuredData, text })).digest('hex')
}

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308])

/**
 * Turns one HTTP response into an observation:
 * indexable (with content hash) | noindex | canonicalized | redirected | deleted | unknown.
 * "unknown" (5xx, timeouts, auth or rate-limit responses) is never treated as a removal.
 */
export function classifyResponse(url, response, origin) {
  const { status, location = null, html = '', robotsHeader = '' } = response
  if (REDIRECT_STATUSES.has(status)) {
    return { state: 'redirected', destination: location ? normalizeUrl(location, url) : null }
  }
  if (status === 404 || status === 410) return { state: 'deleted' }
  if (status !== 200) return { state: 'unknown', detail: `HTTP ${status || 'network error'}` }
  const signals = extractPageSignals(html)
  if (/\bnoindex\b/i.test(signals.robots) || /\bnoindex\b/i.test(robotsHeader)) return { state: 'noindex' }
  if (signals.canonical) {
    const canonical = normalizeUrl(signals.canonical, origin)
    if (canonical !== url) return { state: 'canonicalized', destination: canonical }
  }
  return { state: 'indexable', hash: fingerprint(signals) }
}

export function emptyState() {
  return { version: STATE_VERSION, updatedAt: null, lastSha: null, pages: {}, removed: {}, legacy: {}, pending: {} }
}

/** Legacy redirects and retired paths as absolute URLs, in the shape planSubmission expects. */
export function legacyEntries(redirects, retiredPaths, origin) {
  const entries = []
  for (const [source, destination] of redirects) {
    if (/[:*(]/.test(source)) continue
    const url = normalizeUrl(source, origin)
    if (url) entries.push({ url, expected: 'redirected', destination: normalizeUrl(destination, origin) })
  }
  for (const path of retiredPaths) {
    const url = normalizeUrl(path, origin)
    if (url) entries.push({ url, expected: 'deleted', destination: null })
  }
  return entries
}

const REMOVAL_STATES = new Set(['deleted', 'redirected', 'noindex', 'canonicalized'])

/** Every URL the planner needs observed for this run. */
export function urlsToObserve({ previous, sitemapUrls, legacy }) {
  const prev = previous ?? emptyState()
  const urls = new Set(sitemapUrls)
  for (const url of Object.keys(prev.pages)) urls.add(url)
  for (const url of Object.keys(prev.pending ?? {})) urls.add(url)
  for (const entry of legacy) {
    if (prev.legacy[entry.url]?.signature !== (entry.destination ?? 'retired')) urls.add(entry.url)
  }
  return [...urls]
}

/**
 * Pure diff between the saved state and what production serves now.
 * Returns the URLs to submit (deduplicated, with a reason each), the next state and warnings.
 */
export function planSubmission({ previous, observations, sitemapUrls, legacy, now, sha = null }) {
  const prev = previous ?? emptyState()
  const reasons = new Map()
  const warnings = []
  const add = (url, reason) => {
    if (url && !reasons.has(url)) reasons.set(url, reason)
  }
  const next = {
    version: STATE_VERSION,
    updatedAt: now,
    lastSha: sha,
    pages: {},
    removed: { ...prev.removed },
    legacy: { ...prev.legacy },
    pending: {},
  }
  let removedCount = 0

  for (const url of sitemapUrls) {
    const obs = observations.get(url)
    if (!obs || obs.state === 'unknown') {
      if (prev.pages[url]) next.pages[url] = prev.pages[url]
      warnings.push(`Could not check ${url} (${obs?.detail ?? 'not fetched'}); left unchanged.`)
      continue
    }
    if (obs.state !== 'indexable') {
      warnings.push(`${url} is listed in the sitemap but is ${obs.state}; not submitted as a page.`)
      continue
    }
    const before = prev.pages[url]
    if (!before) add(url, prev.removed[url] ? 'restored' : 'new')
    else if (before.hash !== obs.hash) add(url, 'updated')
    next.pages[url] = { hash: obs.hash }
    delete next.removed[url]
  }

  for (const [url, before] of Object.entries(prev.pages)) {
    if (next.pages[url]) continue
    const obs = observations.get(url)
    if (!obs || obs.state === 'unknown') {
      next.pages[url] = before
      warnings.push(`Could not check previously indexed ${url} (${obs?.detail ?? 'not fetched'}); left unchanged.`)
      continue
    }
    if (obs.state === 'indexable') {
      next.pages[url] = { hash: obs.hash }
      if (obs.hash !== before.hash) add(url, 'updated')
      warnings.push(`${url} is indexable but missing from the sitemap.`)
      continue
    }
    if (!REMOVAL_STATES.has(obs.state)) continue
    removedCount += 1
    add(url, obs.state)
    next.removed[url] = { reason: obs.state, at: now }
    if (obs.destination && next.pages[obs.destination]) add(obs.destination, 'redirect target')
  }

  for (const entry of legacy) {
    const signature = entry.destination ?? 'retired'
    if (prev.legacy[entry.url]?.signature === signature) continue
    const obs = observations.get(entry.url)
    const live =
      entry.expected === 'redirected'
        ? obs?.state === 'redirected' && obs.destination === entry.destination
        : obs?.state === 'deleted'
    if (!live) {
      warnings.push(`${entry.url} does not yet return its expected ${entry.expected} response; will retry next deployment.`)
      continue
    }
    add(entry.url, entry.expected)
    if (entry.destination && next.pages[entry.destination]) add(entry.destination, 'redirect target')
    next.legacy[entry.url] = { signature, at: now }
  }

  for (const [url, pending] of Object.entries(prev.pending ?? {})) {
    if (reasons.has(url)) {
      next.pending[url] = pending
      continue
    }
    if (pending.attempts >= MAX_PENDING_ATTEMPTS) {
      warnings.push(`Giving up on ${url} after ${pending.attempts} failed submissions.`)
      continue
    }
    add(url, `retry (${pending.reason})`)
    next.pending[url] = pending
  }

  const previousCount = Object.keys(prev.pages).length
  const limit = Math.max(MASS_REMOVAL_MIN, Math.ceil(previousCount * MASS_REMOVAL_RATIO))
  const blocked = previousCount > 0 && removedCount > limit
  if (blocked) {
    warnings.push(
      `${removedCount} of ${previousCount} previously indexable pages disappeared at once (limit ${limit}). Nothing was submitted; check the deployment.`,
    )
  }
  return { urls: [...reasons.keys()], reasons, next, warnings, blocked, firstRun: !previous }
}

/** Records the outcome of a submission in the next state: failures are queued, successes cleared. */
export function applySubmissionResults(next, reasons, results) {
  for (const result of results) {
    for (const url of result.urls) {
      if (result.ok) {
        delete next.pending[url]
      } else {
        const attempts = (next.pending[url]?.attempts ?? 0) + 1
        const reason = next.pending[url]?.reason ?? reasons.get(url) ?? 'unknown'
        next.pending[url] = { reason, attempts, lastStatus: result.status, at: next.updatedAt }
      }
    }
  }
  return next
}

export function chunk(items, size) {
  const out = []
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size))
  return out
}

/** Only the official endpoint, or a local mock server for testing, may receive submissions. */
export function assertEndpoint(endpoint) {
  if (endpoint === INDEXNOW_ENDPOINT) return endpoint
  let url
  try {
    url = new URL(endpoint)
  } catch {
    throw new Error(`Invalid IndexNow endpoint: ${endpoint}`)
  }
  if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) return endpoint
  throw new Error(`Refusing to submit to ${url.host}; only ${INDEXNOW_ENDPOINT} or a local test server is allowed.`)
}

const BACKOFF_MS = [5000, 15000, 45000]
const MAX_WAIT_MS = 120000

function retryAfterMs(value) {
  if (!value) return null
  const seconds = Number(value)
  if (Number.isFinite(seconds)) return seconds * 1000
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : null
}

/**
 * POSTs URLs to IndexNow in batches. 200 and 202 are success. 429, 5xx and network errors
 * are retried with backoff (honouring Retry-After) up to MAX_REQUEST_ATTEMPTS; 400, 403 and 422
 * are permanent. Never throws: failures are returned per batch.
 */
export async function submitUrls(urls, options) {
  const { endpoint, host, key, keyLocation, fetchImpl = fetch, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), log = () => {} } = options
  assertEndpoint(endpoint)
  const results = []
  for (const batch of chunk(urls, MAX_URLS_PER_REQUEST)) {
    let attempt = 0
    for (;;) {
      attempt += 1
      let status = 0
      let detail = ''
      let wait = null
      try {
        const response = await fetchImpl(endpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json; charset=utf-8' },
          body: JSON.stringify({ host, key, keyLocation, urlList: batch }),
          signal: AbortSignal.timeout(30000),
        })
        status = response.status
        if (status === 200 || status === 202) {
          results.push({ urls: batch, ok: true, status, attempts: attempt })
          break
        }
        wait = retryAfterMs(response.headers.get('retry-after'))
        detail = (await response.text().catch(() => '')).slice(0, 300)
      } catch (error) {
        detail = error instanceof Error ? error.message : String(error)
      }
      const retryable = status === 0 || status === 429 || status >= 500
      if (!retryable || attempt >= MAX_REQUEST_ATTEMPTS) {
        results.push({ urls: batch, ok: false, status, attempts: attempt, detail })
        break
      }
      const delay = Math.min(wait ?? BACKOFF_MS[attempt - 1] ?? BACKOFF_MS.at(-1), MAX_WAIT_MS)
      log(`IndexNow returned ${status || 'a network error'}; retrying in ${Math.round(delay / 1000)}s (attempt ${attempt + 1} of ${MAX_REQUEST_ATTEMPTS}).`)
      await sleep(delay)
    }
  }
  return results
}
