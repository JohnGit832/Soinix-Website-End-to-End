/**
 * Crawls a running build and checks the metadata in its server-rendered HTML.
 * Usage: start the site (`pnpm build && pnpm start`), then `pnpm audit:metadata [baseUrl]`.
 * Exits 1 on errors (missing, duplicate or out-of-range descriptions, missing or duplicate tags).
 * noindex pages are reported but excluded from the uniqueness checks.
 */
import { checkDescription, checkTitle, findDuplicates } from '../lib/metadata-rules.ts'

const BASE = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '')
const SKIP = /^\/(_next|api|opengraph-image|icon|apple-icon|favicon)|\.\w+$/

const decode = (s) =>
  s?.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')

function readMeta(html) {
  const meta = {}
  for (const tag of html.match(/<meta [^>]*>/g) ?? []) {
    const key = tag.match(/(?:name|property)="([^"]*)"/)?.[1]
    const content = tag.match(/content="([^"]*)"/)?.[1]
    if (key) (meta[key] ??= []).push(decode(content))
  }
  return {
    titles: [...html.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => decode(m[1])),
    canonicals: [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]),
    meta,
  }
}

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text()
const sitemapPaths = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname))
const queue = ['/', ...sitemapPaths]
const seen = new Set()
const pages = []
const problems = []
const report = (path, level, message) => problems.push({ path, level, message })

while (queue.length) {
  const path = queue.shift()
  if (seen.has(path)) continue
  seen.add(path)
  const res = await fetch(BASE + path, { redirect: 'manual' })
  if (res.status !== 200) {
    if (sitemapPaths.has(path)) report(path, 'error', `listed in sitemap but returned ${res.status}`)
    continue
  }
  const html = await res.text()
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const href = m[1].replace(/\/$/, '') || '/'
    if (!SKIP.test(href)) queue.push(href)
  }

  const { titles, canonicals, meta } = readMeta(html)
  const description = meta.description?.[0]
  const noindex = /noindex/.test(meta.robots?.join(',') ?? '')
  const indexable = noindex === false || sitemapPaths.has(path)
  pages.push({ path, title: titles[0], description, indexable })

  if (titles.length > 1) report(path, 'error', `${titles.length} <title> tags`)
  if ((meta.description?.length ?? 0) > 1) report(path, 'error', `${meta.description.length} description tags`)
  if (canonicals.length !== 1) report(path, 'error', `${canonicals.length} canonical links`)
  if (!meta['og:title']) report(path, 'error', 'missing og:title')
  if (!meta['og:description']) report(path, 'error', 'missing og:description')
  if (!meta['og:image']) report(path, 'error', 'missing og:image')
  if (!meta['twitter:card']) report(path, 'error', 'missing twitter:card')
  if (!meta.robots) report(path, 'warning', 'no robots meta tag (inherits crawler default)')
  for (const issue of [...checkTitle(titles[0]), ...checkDescription(description)]) report(path, issue.level, issue.message)
}

const indexable = pages.filter((p) => p.indexable)
for (const field of ['title', 'description']) {
  for (const paths of findDuplicates(indexable.map((p) => ({ key: p.path, value: p[field] }))).values()) {
    report(paths.join(', '), 'error', `duplicate ${field}`)
  }
}

for (const p of pages) console.log(`${String(p.description?.length ?? 0).padStart(3)}  ${p.path}`)
for (const { path, level, message } of problems) console.log(`${level.toUpperCase().padEnd(7)} ${path}: ${message}`)
const errorCount = problems.filter((p) => p.level === 'error').length
console.log(`\n${pages.length} pages checked, ${errorCount} errors, ${problems.length - errorCount} warnings`)
process.exit(errorCount ? 1 : 0)
