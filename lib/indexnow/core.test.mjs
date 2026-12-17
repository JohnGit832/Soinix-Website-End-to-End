import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { INDEXNOW_ENDPOINT, INDEXNOW_KEY } from './config.mjs'
import {
  applySubmissionResults,
  assertEndpoint,
  classifyResponse,
  extractPageSignals,
  fingerprint,
  legacyEntries,
  normalizeUrl,
  parseSitemap,
  planSubmission,
  submitUrls,
  urlsToObserve,
} from './core.mjs'
import { LEGACY_REDIRECTS, RETIRED_PATHS } from '../legacy-urls.mjs'

const O = 'https://soinix.com'
const page = (main, { robots = 'index, follow', canonical = 'https://soinix.com/a', extra = '' } = {}) =>
  `<html><head><title>T</title><meta name="robots" content="${robots}"/><meta name="description" content="D"/>` +
  `<link rel="canonical" href="${canonical}"/><script nonce="${Math.random()}">self.__next_f.push([1,"${Math.random()}"])</script></head>` +
  `<body><header>Nav</header><main>${main}</main><footer>(c) ${Math.random()}</footer>${extra}</body></html>`

test('key file in public/ matches the configured key', () => {
  assert.match(INDEXNOW_KEY, /^[a-f0-9]{32}$/)
  assert.equal(readFileSync(new URL(`../../public/${INDEXNOW_KEY}.txt`, import.meta.url), 'utf8').trim(), INDEXNOW_KEY)
})

test('normalizeUrl keeps only clean canonical URLs on the site', () => {
  assert.equal(normalizeUrl('https://soinix.com/', O), O)
  assert.equal(normalizeUrl('/', O), O)
  assert.equal(normalizeUrl('https://soinix.com/b2b/?utm_source=x#top', O), `${O}/b2b`)
  assert.equal(normalizeUrl('https://SOINIX.com//blog//post/', O), `${O}/blog/post`)
  assert.equal(normalizeUrl('http://soinix.com/b2b', O), null)
  assert.equal(normalizeUrl('https://www.soinix.com/b2b', O), null)
  assert.equal(normalizeUrl('https://evil.com/soinix.com', O), null)
  assert.equal(normalizeUrl('https://soinix.com:8443/b2b', O), null)
  assert.equal(normalizeUrl('https://soinix.com/api/contact', O), null)
  assert.equal(normalizeUrl('https://soinix.com/_next/static/x.js', O), null)
  assert.equal(normalizeUrl('', O), null)
})

test('parseSitemap reads and decodes <loc> entries', () => {
  assert.deepEqual(parseSitemap('<urlset><url><loc> https://soinix.com/a?x=1&amp;y=2 </loc></url><url><loc>https://soinix.com</loc></url></urlset>'), [
    'https://soinix.com/a?x=1&y=2',
    'https://soinix.com',
  ])
})

test('fingerprint ignores scripts, nonces and content outside <main>', () => {
  const a = fingerprint(extractPageSignals(page('<h1>Hello</h1><p>World &amp; more</p>')))
  const b = fingerprint(extractPageSignals(page('<h1>Hello</h1>\n  <p>World &amp; more</p><!--$-->')))
  assert.equal(a, b)
  assert.notEqual(a, fingerprint(extractPageSignals(page('<h1>Hello</h1><p>Changed</p>'))))
  assert.notEqual(a, fingerprint(extractPageSignals(page('<h1>Hello</h1><p>World &amp; more</p>', { robots: 'index' }))))
  const withLd = (v) => page(`<p>x</p><script type="application/ld+json">{"a":${v}}</script>`)
  assert.notEqual(fingerprint(extractPageSignals(withLd(1))), fingerprint(extractPageSignals(withLd(2))))
})

test('classifyResponse covers every outcome', () => {
  const url = `${O}/a`
  assert.equal(classifyResponse(url, { status: 200, html: page('x') }, O).state, 'indexable')
  assert.equal(classifyResponse(url, { status: 200, html: page('x', { robots: 'noindex, follow' }) }, O).state, 'noindex')
  assert.equal(classifyResponse(url, { status: 200, html: page('x'), robotsHeader: 'noindex' }, O).state, 'noindex')
  assert.deepEqual(classifyResponse(url, { status: 200, html: page('x', { canonical: `${O}/b` }) }, O), { state: 'canonicalized', destination: `${O}/b` })
  assert.deepEqual(classifyResponse(url, { status: 308, location: '/b#frag' }, O), { state: 'redirected', destination: `${O}/b` })
  assert.equal(classifyResponse(url, { status: 404 }, O).state, 'deleted')
  assert.equal(classifyResponse(url, { status: 410 }, O).state, 'deleted')
  for (const status of [0, 401, 429, 500, 503]) assert.equal(classifyResponse(url, { status }, O).state, 'unknown')
})

test('legacy entries come from the shared redirect list and include the WordPress fixes', () => {
  const entries = legacyEntries(LEGACY_REDIRECTS, RETIRED_PATHS, O)
  assert.deepEqual(entries.find((e) => e.url === `${O}/about-us`), { url: `${O}/about-us`, expected: 'redirected', destination: `${O}/about` })
  assert.deepEqual(entries.find((e) => e.url === `${O}/privacy-policy-2`)?.destination, `${O}/privacy`)
  assert.deepEqual(entries.find((e) => e.url === `${O}/solutions`)?.destination, O)
  assert.equal(entries.find((e) => e.url === `${O}/cleaning-services`)?.expected, 'deleted')
  const sources = LEGACY_REDIRECTS.map(([s]) => s)
  assert.equal(new Set(sources).size, sources.length, 'duplicate redirect source')
  const destinations = new Set(LEGACY_REDIRECTS.map(([, d]) => d.split('#')[0]))
  for (const s of sources) assert.ok(!destinations.has(s), `redirect chain through ${s}`)
})

const NOW = '2026-12-17T00:00:00.000Z'
const ix = (hash) => ({ state: 'indexable', hash })
const obsMap = (o) => new Map(Object.entries(o))
const state = (pages, extra = {}) => ({ version: 1, updatedAt: 'x', lastSha: null, pages, removed: {}, legacy: {}, pending: {}, ...extra })

test('first run notifies every indexable page and live legacy URL', () => {
  const legacy = [
    { url: `${O}/about-us`, expected: 'redirected', destination: `${O}/about` },
    { url: `${O}/cleaning-services`, expected: 'deleted', destination: null },
  ]
  const plan = planSubmission({
    previous: null,
    sitemapUrls: [O, `${O}/about`],
    legacy,
    now: NOW,
    observations: obsMap({ [O]: ix('h'), [`${O}/about`]: ix('a'), [`${O}/about-us`]: { state: 'redirected', destination: `${O}/about` }, [`${O}/cleaning-services`]: { state: 'deleted' } }),
  })
  assert.equal(plan.firstRun, true)
  assert.deepEqual(plan.urls, [O, `${O}/about`, `${O}/about-us`, `${O}/cleaning-services`])
  assert.equal(plan.next.legacy[`${O}/about-us`].signature, `${O}/about`)
  assert.equal(plan.next.legacy[`${O}/cleaning-services`].signature, 'retired')
})

test('unchanged deployments submit nothing and legacy URLs are not resubmitted', () => {
  const previous = state({ [O]: { hash: 'h' } }, { legacy: { [`${O}/about-us`]: { signature: `${O}/about` } } })
  const legacy = [{ url: `${O}/about-us`, expected: 'redirected', destination: `${O}/about` }]
  assert.deepEqual(urlsToObserve({ previous, sitemapUrls: [O], legacy }), [O])
  const plan = planSubmission({ previous, sitemapUrls: [O], legacy, now: NOW, observations: obsMap({ [O]: ix('h') }) })
  assert.deepEqual(plan.urls, [])
})

test('new, updated, deleted and noindexed pages are each detected', () => {
  const previous = state({ [O]: { hash: 'h' }, [`${O}/a`]: { hash: 'a' }, [`${O}/gone`]: { hash: 'g' }, [`${O}/hidden`]: { hash: 'x' } })
  const plan = planSubmission({
    previous,
    sitemapUrls: [O, `${O}/a`, `${O}/new`],
    legacy: [],
    now: NOW,
    observations: obsMap({ [O]: ix('h'), [`${O}/a`]: ix('a2'), [`${O}/new`]: ix('n'), [`${O}/gone`]: { state: 'deleted' }, [`${O}/hidden`]: { state: 'noindex' } }),
  })
  assert.deepEqual(Object.fromEntries(plan.reasons), { [`${O}/a`]: 'updated', [`${O}/new`]: 'new', [`${O}/gone`]: 'deleted', [`${O}/hidden`]: 'noindex' })
  assert.deepEqual(Object.keys(plan.next.pages).sort(), [O, `${O}/a`, `${O}/new`])
  assert.equal(plan.next.removed[`${O}/gone`].reason, 'deleted')
})

test('a changed slug notifies both the old and the new URL', () => {
  const previous = state({ [`${O}/blog/old`]: { hash: 'p' } })
  const plan = planSubmission({
    previous,
    sitemapUrls: [`${O}/blog/new`],
    legacy: [],
    now: NOW,
    observations: obsMap({ [`${O}/blog/new`]: ix('p'), [`${O}/blog/old`]: { state: 'redirected', destination: `${O}/blog/new` } }),
  })
  assert.deepEqual(Object.fromEntries(plan.reasons), { [`${O}/blog/new`]: 'new', [`${O}/blog/old`]: 'redirected' })
})

test('restored pages, transient errors and sitemap omissions are handled conservatively', () => {
  const previous = state({ [`${O}/flaky`]: { hash: 'f' }, [`${O}/orphan`]: { hash: 'o' } }, { removed: { [`${O}/back`]: { reason: 'deleted' } } })
  const plan = planSubmission({
    previous,
    sitemapUrls: [`${O}/back`, `${O}/flaky`],
    legacy: [],
    now: NOW,
    observations: obsMap({ [`${O}/back`]: ix('b'), [`${O}/flaky`]: { state: 'unknown', detail: 'HTTP 503' }, [`${O}/orphan`]: ix('o') }),
  })
  assert.deepEqual(Object.fromEntries(plan.reasons), { [`${O}/back`]: 'restored' })
  assert.equal(plan.next.pages[`${O}/flaky`].hash, 'f')
  assert.equal(plan.next.removed[`${O}/back`], undefined)
  assert.ok(plan.warnings.some((w) => w.includes('missing from the sitemap')))
})

test('legacy URLs that are not live yet are retried later, not recorded', () => {
  const legacy = [{ url: `${O}/about-us`, expected: 'redirected', destination: `${O}/about` }]
  const plan = planSubmission({ previous: state({}), sitemapUrls: [], legacy, now: NOW, observations: obsMap({ [`${O}/about-us`]: { state: 'deleted' } }) })
  assert.deepEqual(plan.urls, [])
  assert.equal(plan.next.legacy[`${O}/about-us`], undefined)
})

test('mass removal blocks the run', () => {
  const pages = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`${O}/p${i}`, { hash: 'x' }]))
  const observations = obsMap(Object.fromEntries(Object.keys(pages).map((u) => [u, { state: 'deleted' }])))
  const plan = planSubmission({ previous: state(pages), sitemapUrls: [], legacy: [], now: NOW, observations })
  assert.equal(plan.blocked, true)
})

test('failed submissions are queued, retried and eventually dropped', () => {
  const plan = planSubmission({ previous: state({}), sitemapUrls: [`${O}/a`], legacy: [], now: NOW, observations: obsMap({ [`${O}/a`]: ix('a') }) })
  applySubmissionResults(plan.next, plan.reasons, [{ urls: [`${O}/a`], ok: false, status: 500 }])
  assert.deepEqual(plan.next.pending[`${O}/a`], { reason: 'new', attempts: 1, lastStatus: 500, at: NOW })
  const retry = planSubmission({ previous: plan.next, sitemapUrls: [`${O}/a`], legacy: [], now: NOW, observations: obsMap({ [`${O}/a`]: ix('a') }) })
  assert.deepEqual(Object.fromEntries(retry.reasons), { [`${O}/a`]: 'retry (new)' })
  applySubmissionResults(retry.next, retry.reasons, [{ urls: [`${O}/a`], ok: true, status: 200 }])
  assert.deepEqual(retry.next.pending, {})
  const exhausted = state({ [`${O}/a`]: { hash: 'a' } }, { pending: { [`${O}/a`]: { reason: 'new', attempts: 5 } } })
  const dropped = planSubmission({ previous: exhausted, sitemapUrls: [`${O}/a`], legacy: [], now: NOW, observations: obsMap({ [`${O}/a`]: ix('a') }) })
  assert.deepEqual(dropped.urls, [])
  assert.ok(dropped.warnings.some((w) => w.startsWith('Giving up')))
})

test('assertEndpoint allows only the official endpoint or localhost', () => {
  assert.equal(assertEndpoint(INDEXNOW_ENDPOINT), INDEXNOW_ENDPOINT)
  assert.ok(assertEndpoint('http://localhost:9999/indexnow'))
  assert.ok(assertEndpoint('http://127.0.0.1:9999/'))
  assert.throws(() => assertEndpoint('https://www.bing.com/indexnow'))
  assert.throws(() => assertEndpoint('https://attacker.example/indexnow'))
})

const fakeResponse = (status, { retryAfter, body = '' } = {}) => ({
  status,
  headers: { get: (h) => (h.toLowerCase() === 'retry-after' ? (retryAfter ?? null) : null) },
  text: async () => body,
})

async function runSubmit(responses, urls = [`${O}/a`]) {
  const calls = []
  const sleeps = []
  const results = await submitUrls(urls, {
    endpoint: 'http://localhost:1/indexnow',
    host: 'soinix.com',
    key: INDEXNOW_KEY,
    keyLocation: `${O}/${INDEXNOW_KEY}.txt`,
    sleep: async (ms) => sleeps.push(ms),
    fetchImpl: async (_url, init) => {
      calls.push(JSON.parse(init.body))
      const next = responses.shift()
      if (next instanceof Error) throw next
      return fakeResponse(...next)
    },
  })
  return { results, calls, sleeps }
}

test('submitUrls sends the protocol payload and accepts 200 and 202', async () => {
  const { results, calls } = await runSubmit([[202]])
  assert.deepEqual(calls[0], { host: 'soinix.com', key: INDEXNOW_KEY, keyLocation: `${O}/${INDEXNOW_KEY}.txt`, urlList: [`${O}/a`] })
  assert.equal(results[0].ok, true)
  assert.equal((await runSubmit([[200]])).results[0].ok, true)
})

test('submitUrls honours Retry-After on 429 and retries network errors', async () => {
  const { results, sleeps } = await runSubmit([[429, { retryAfter: '7' }], new Error('socket hang up'), [200]])
  assert.equal(results[0].ok, true)
  assert.equal(results[0].attempts, 3)
  assert.deepEqual(sleeps, [7000, 15000])
})

test('submitUrls stops after bounded retries and never retries permanent errors', async () => {
  const failing = await runSubmit([[500], [502], [503], [500], [200]])
  assert.equal(failing.results[0].ok, false)
  assert.equal(failing.calls.length, 4)
  for (const status of [400, 403, 422]) {
    const r = await runSubmit([[status, { body: 'bad' }]])
    assert.equal(r.calls.length, 1)
    assert.equal(r.results[0].ok, false)
  }
})

test('submitUrls splits large lists into protocol-sized batches', async () => {
  const urls = Array.from({ length: 10001 }, (_, i) => `${O}/p${i}`)
  const { calls } = await runSubmit([[200], [200]], urls)
  assert.deepEqual(calls.map((c) => c.urlList.length), [10000, 1])
})
