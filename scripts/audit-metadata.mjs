/**
 * Crawls a running build and checks the metadata in its server-rendered HTML.
 * Usage: start the site (`pnpm build && pnpm start`), then
 *   `pnpm audit:metadata [baseUrl] [--expect=production|preview]`
 * Exits 1 on errors (missing, duplicate or out-of-range descriptions, missing or duplicate tags,
 * and indexing-policy violations when --expect is given). Editorial issues are warnings only.
 * noindex pages are reported but excluded from the uniqueness checks.
 *
 * --expect=production: robots.txt allows crawling and lists the sitemap; the home page is indexable;
 *   every sitemap URL returns 200, is indexable and is its own canonical.
 * --expect=preview: robots.txt blocks all crawling and every page is noindex.
 */
import { existsSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { checkDescription, checkTitle, findDuplicates } from '../lib/metadata-rules.ts'
import { findUnsupportedRobotsLines } from '../lib/robots-policy.ts'

// The app's TypeScript uses extensionless relative imports (bundler resolution); let Node resolve them to .ts.
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context)
    } catch (error) {
      if (!/^\.\.?\//.test(specifier) || /\.\w+$/.test(specifier)) throw error
      return next(`${specifier}.ts`, context)
    }
  },
})
const { DEDICATED_ROUTES, PLANNED_PAGES, PLACEHOLDER_PAGES, STANDALONE_ROUTES } = await import('../lib/pages.ts')
// Placeholder pages rendered by app/[...slug] (no page.tsx of their own) are intentionally noindex and out of the sitemap.
const hasOwnPage = (href) => existsSync(new URL(`../app${href}/page.tsx`, import.meta.url))
const EXCLUDED_ROUTES = new Set(
  PLACEHOLDER_PAGES.map((p) => p.href).filter((href) => !STANDALONE_ROUTES.has(href) && !hasOwnPage(href)),
)
const KNOWN_ROUTES = new Set(['/', '/book', '/blog', ...DEDICATED_ROUTES, ...STANDALONE_ROUTES, ...PLANNED_PAGES.map((p) => p.href)])

const args = process.argv.slice(2)
const EXPECT = args.find((a) => a.startsWith('--expect='))?.split('=')[1]
if (EXPECT && !['production', 'preview'].includes(EXPECT)) {
  console.error(`Unknown --expect value "${EXPECT}". Use production or preview.`)
  process.exit(2)
}
const BASE = (args.find((a) => !a.startsWith('--')) ?? 'http://localhost:3000').replace(/\/$/, '')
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
const queue = [...KNOWN_ROUTES, ...sitemapPaths]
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
    else if (KNOWN_ROUTES.has(path)) report(path, 'error', `known route returned ${res.status}`)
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
  const canonicalPath = canonicals[0] ? new URL(canonicals[0], BASE).pathname.replace(/(.)\/$/, '$1') : null
  pages.push({ path, title: titles[0], description, indexable, noindex, canonicalPath })

  if (EXPECT === 'preview' && !noindex) report(path, 'error', 'indexable on a preview build')
  if (EXPECT === 'production' && sitemapPaths.has(path)) {
    if (noindex) report(path, 'error', 'listed in sitemap but noindex')
    if (canonicalPath && canonicalPath !== path) report(path, 'error', `listed in sitemap but canonical is ${canonicalPath}`)
  }
  if (EXPECT === 'production' && path === '/' && noindex) report(path, 'error', 'home page is noindex on a production build')
  if (EXCLUDED_ROUTES.has(path)) {
    if (!noindex) report(path, 'error', 'placeholder page is indexable (expected noindex)')
    if (sitemapPaths.has(path)) report(path, 'error', 'placeholder page is listed in sitemap')
  }
  if (EXPECT === 'production' && noindex === false && !sitemapPaths.has(path)) report(path, 'warning', 'indexable but missing from sitemap')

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

const robotsTxt = await (await fetch(`${BASE}/robots.txt`)).text()
const blocksEverything = /^disallow:\s*\/\s*$/im.test(robotsTxt)
for (const line of findUnsupportedRobotsLines(robotsTxt)) report('/robots.txt', 'error', `unsupported directive "${line}"`)
if (EXPECT === 'production') {
  if (blocksEverything) report('/robots.txt', 'error', 'blocks all crawling on a production build')
  if (!/^sitemap:\s*https:\/\/\S+\/sitemap\.xml/im.test(robotsTxt)) report('/robots.txt', 'error', 'missing Sitemap line')
}
if (EXPECT === 'preview' && !blocksEverything) report('/robots.txt', 'error', 'allows crawling on a preview build')

const indexable = pages.filter((p) => p.indexable)
for (const field of ['title', 'description']) {
  for (const paths of findDuplicates(indexable.map((p) => ({ key: p.path, value: p[field] }))).values()) {
    report(paths.join(', '), 'error', `duplicate ${field}`)
  }
}

for (const p of pages) {
  const flags = [
    p.noindex ? 'noindex' : 'index',
    sitemapPaths.has(p.path) ? 'sitemap' : '',
    EXCLUDED_ROUTES.has(p.path) ? 'excluded' : '',
  ]
    .filter(Boolean)
    .join(',')
  console.log(`${String(p.title?.length ?? 0).padStart(3)}t ${String(p.description?.length ?? 0).padStart(3)}d  ${flags.padEnd(15)} ${p.path}`)
}
for (const { path, level, message } of problems) console.log(`${level.toUpperCase().padEnd(7)} ${path}: ${message}`)
const errorCount = problems.filter((p) => p.level === 'error').length
console.log(
  `\n${pages.length} pages checked (${pages.filter((p) => !p.noindex).length} indexable, ` +
    `${pages.filter((p) => p.noindex).length} noindex, ${pages.filter((p) => EXCLUDED_ROUTES.has(p.path)).length} intentionally excluded, ` +
    `${sitemapPaths.size} in sitemap)` +
    `${EXPECT ? `, expecting ${EXPECT}` : ''}: ${errorCount} errors, ${problems.length - errorCount} warnings`,
)
process.exit(errorCount ? 1 : 0)
