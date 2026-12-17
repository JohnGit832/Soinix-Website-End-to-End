#!/usr/bin/env node
/**
 * IndexNow notifier. Crawls the live site, diffs it against the saved state and submits
 * only new, updated, redirected, removed or noindexed URLs.
 *
 *   node scripts/indexnow.mjs --state .indexnow/state.json [--mode dry-run|baseline|submit]
 *
 * Modes:
 *   dry-run   (default) report what would be submitted; never submits, never writes state.
 *   baseline  record the current site as already notified; never submits.
 *   submit    submit changes and write state. Requires INDEXNOW_ENABLED=true when using the
 *             official endpoint, and is refused when --fetch-origin points anywhere but production.
 *
 * Testing options: --fetch-origin http://localhost:3100 crawls a local build in place of
 * soinix.com (URLs are still treated as soinix.com URLs); --endpoint http://localhost:PORT/
 * sends submissions to a local mock server.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { INDEXNOW_ENDPOINT, INDEXNOW_KEY, KEY_LOCATION, SITE_HOST, SITE_ORIGIN } from '../lib/indexnow/config.mjs'
import {
  STATE_VERSION,
  applySubmissionResults,
  assertEndpoint,
  classifyResponse,
  legacyEntries,
  normalizeUrl,
  parseSitemap,
  planSubmission,
  submitUrls,
  urlsToObserve,
} from '../lib/indexnow/core.mjs'
import { LEGACY_REDIRECTS, RETIRED_PATHS } from '../lib/legacy-urls.mjs'

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [key, ...rest] = arg.replace(/^--/, '').split('=')
    return [key, rest.length ? rest.join('=') : 'true']
  }),
)
const mode = args.mode ?? 'dry-run'
const statePath = args.state ?? '.indexnow/state.json'
const fetchOrigin = (args['fetch-origin'] ?? SITE_ORIGIN).replace(/\/$/, '')
const endpoint = args.endpoint ?? INDEXNOW_ENDPOINT
const sha = process.env.DEPLOY_SHA || null
const lines = []
const log = (message = '') => {
  lines.push(message)
  console.log(message)
}

function fail(message) {
  log(`ERROR: ${message}`)
  writeSummary()
  process.exit(1)
}

function writeSummary() {
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\`\`\`\n${lines.join('\n')}\n\`\`\`\n`)
}

const toFetchUrl = (url) => url.replace(SITE_ORIGIN, fetchOrigin)

async function fetchWithRetry(url, init, tries = 2) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(20000) })
      if (response.status < 500 || attempt >= tries) return response
    } catch (error) {
      if (attempt >= tries) throw error
    }
    await new Promise((r) => setTimeout(r, 2000 * attempt))
  }
}

async function observe(url) {
  try {
    const response = await fetchWithRetry(toFetchUrl(url), {
      redirect: 'manual',
      headers: { 'user-agent': 'SoinixIndexNow/1.0 (+https://soinix.com)', accept: 'text/html' },
    })
    const isHtml = (response.headers.get('content-type') ?? '').includes('text/html')
    const html = response.status === 200 && isHtml ? await response.text() : ''
    if (response.status === 200 && !isHtml) return { state: 'unknown', detail: 'non-HTML response' }
    return classifyResponse(
      url,
      {
        status: response.status,
        location: response.headers.get('location'),
        robotsHeader: response.headers.get('x-robots-tag') ?? '',
        html,
      },
      SITE_ORIGIN,
    )
  } catch (error) {
    return { state: 'unknown', detail: error instanceof Error ? error.message : String(error) }
  }
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length)
  let index = 0
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (index < items.length) {
        const i = index++
        results[i] = await fn(items[i])
      }
    }),
  )
  return results
}

function loadState() {
  if (!existsSync(statePath)) return null
  const state = JSON.parse(readFileSync(statePath, 'utf8'))
  if (state.version !== STATE_VERSION) fail(`Unsupported state version ${state.version} in ${statePath}.`)
  return state
}

async function main() {
  if (!['dry-run', 'baseline', 'submit'].includes(mode)) fail(`Unknown mode "${mode}".`)
  const official = endpoint === INDEXNOW_ENDPOINT
  if (mode === 'submit') {
    assertEndpoint(endpoint)
    if (official && process.env.INDEXNOW_ENABLED !== 'true') fail('Submit mode needs INDEXNOW_ENABLED=true to use the official endpoint.')
    if (official && fetchOrigin !== SITE_ORIGIN) fail('Refusing to submit to the official endpoint while crawling a non-production origin.')
  }
  log(`IndexNow ${mode} for ${SITE_ORIGIN} (crawling ${fetchOrigin}${sha ? `, deployment ${sha.slice(0, 7)}` : ''})`)

  const previous = loadState()
  log(previous ? `Loaded state from ${previous.updatedAt} (${Object.keys(previous.pages).length} pages).` : 'No saved state: first run.')

  const sitemapResponse = await fetchWithRetry(`${fetchOrigin}/sitemap.xml`, {}, 3).catch((e) => fail(`Sitemap fetch failed: ${e.message}`))
  if (sitemapResponse.status !== 200) fail(`Sitemap returned HTTP ${sitemapResponse.status}; nothing submitted.`)
  const sitemapUrls = [...new Set(parseSitemap(await sitemapResponse.text()).map((u) => normalizeUrl(u, SITE_ORIGIN)).filter(Boolean))]
  if (!sitemapUrls.length) fail('Sitemap has no submittable URLs; nothing submitted.')

  const legacy = legacyEntries(LEGACY_REDIRECTS, RETIRED_PATHS, SITE_ORIGIN)
  const targets = urlsToObserve({ previous, sitemapUrls, legacy })
  const observed = await mapLimit(targets, 4, observe)
  const observations = new Map(targets.map((url, i) => [url, observed[i]]))
  log(`Checked ${targets.length} URLs (${sitemapUrls.length} from the sitemap).`)

  const plan = planSubmission({ previous, observations, sitemapUrls, legacy, now: new Date().toISOString(), sha })
  for (const warning of plan.warnings) log(`warning: ${warning}`)
  if (plan.blocked) fail('Mass-removal guard triggered.')

  log(plan.urls.length ? `${plan.urls.length} URL(s) to notify:` : 'No changes to notify.')
  for (const url of plan.urls) log(`  ${plan.reasons.get(url).padEnd(16)} ${url}`)

  if (mode === 'dry-run') {
    log('Dry run: nothing submitted and no state written.')
    return writeSummary()
  }

  if (mode === 'submit' && plan.urls.length) {
    const keyResponse = await fetchWithRetry(`${fetchOrigin}/${INDEXNOW_KEY}.txt`, {}, 3).catch(() => null)
    const keyText = keyResponse && keyResponse.status === 200 ? (await keyResponse.text()).trim() : null
    if (keyText !== INDEXNOW_KEY) fail(`Key file ${KEY_LOCATION} is not being served correctly; nothing submitted.`)
    const results = await submitUrls(plan.urls, { endpoint, host: SITE_HOST, key: INDEXNOW_KEY, keyLocation: KEY_LOCATION, log })
    applySubmissionResults(plan.next, plan.reasons, results)
    for (const r of results) log(`${r.ok ? 'Submitted' : 'FAILED'} ${r.urls.length} URL(s): HTTP ${r.status || 'network error'} after ${r.attempts} attempt(s)${r.detail ? ` - ${r.detail}` : ''}`)
    mkdirSync(dirname(statePath), { recursive: true })
    writeFileSync(statePath, `${JSON.stringify(plan.next, null, 2)}\n`)
    if (results.some((r) => !r.ok)) fail(`Some submissions failed and were queued for the next deployment (${Object.keys(plan.next.pending).length} pending).`)
  } else {
    mkdirSync(dirname(statePath), { recursive: true })
    writeFileSync(statePath, `${JSON.stringify(plan.next, null, 2)}\n`)
    if (mode === 'baseline') log('Baseline: state recorded, nothing submitted.')
  }
  log(`State written to ${statePath}.`)
  writeSummary()
}

main().catch((error) => fail(error instanceof Error ? error.stack ?? error.message : String(error)))
