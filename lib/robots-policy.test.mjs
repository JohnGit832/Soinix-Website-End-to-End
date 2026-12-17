import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  SEARCH_AND_RETRIEVAL_AGENTS,
  TRAINING_AGENTS,
  buildRobots,
  findUnsupportedRobotsLines,
} from './robots-policy.ts'

const SITE_URL = 'https://soinix.com'

/** Mirrors how Next.js serialises MetadataRoute.Robots into robots.txt. */
function serialise(robots) {
  const lines = []
  for (const rule of [robots.rules].flat()) {
    for (const agent of [rule.userAgent].flat()) lines.push(`User-Agent: ${agent}`)
    for (const path of [rule.allow ?? []].flat()) lines.push(`Allow: ${path}`)
    for (const path of [rule.disallow ?? []].flat()) lines.push(`Disallow: ${path}`)
    lines.push('')
  }
  if (robots.host) lines.push(`Host: ${robots.host}`)
  for (const url of [robots.sitemap ?? []].flat()) lines.push(`Sitemap: ${url}`)
  return lines.join('\n')
}

test('production robots has no Host directive', () => {
  const robots = buildRobots(SITE_URL, true)
  assert.equal('host' in robots, false)
  assert.deepEqual(findUnsupportedRobotsLines(serialise(robots)), [])
})

test('preview robots has no Host directive', () => {
  const robots = buildRobots(SITE_URL, false)
  assert.equal('host' in robots, false)
  assert.deepEqual(findUnsupportedRobotsLines(serialise(robots)), [])
})

test('production robots keeps the sitemap declaration', () => {
  assert.equal(buildRobots(SITE_URL, true).sitemap, 'https://soinix.com/sitemap.xml')
})

test('production robots allows every search, AI retrieval and training agent plus the wildcard', () => {
  const { rules } = buildRobots(SITE_URL, true)
  assert.deepEqual(rules, [
    { userAgent: SEARCH_AND_RETRIEVAL_AGENTS, allow: '/' },
    { userAgent: TRAINING_AGENTS, allow: '/' },
    { userAgent: '*', allow: '/' },
  ])
  for (const agent of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'GPTBot', 'ClaudeBot', 'CCBot']) {
    assert.ok([...SEARCH_AND_RETRIEVAL_AGENTS, ...TRAINING_AGENTS].includes(agent), `${agent} missing`)
  }
  assert.equal(rules.some((r) => r.disallow), false)
})

test('preview and development robots block all crawling and list no sitemap', () => {
  assert.deepEqual(buildRobots(SITE_URL, false), { rules: [{ userAgent: '*', disallow: '/' }] })
})

test('the validator flags Host and other unsupported directives', () => {
  const txt = 'User-Agent: *\nAllow: /\n\nHost: https://soinix.com\nCrawl-delay: 5\nSitemap: https://soinix.com/sitemap.xml\n# Host: comment is fine'
  assert.deepEqual(findUnsupportedRobotsLines(txt), ['Host: https://soinix.com', 'Crawl-delay: 5'])
})

test('the validator flags Host case-insensitively', () => {
  assert.deepEqual(findUnsupportedRobotsLines('host: soinix.com'), ['host: soinix.com'])
  assert.deepEqual(findUnsupportedRobotsLines('HOST:soinix.com'), ['HOST:soinix.com'])
})

test('the robots route does not reintroduce a host field', () => {
  const source = readFileSync(new URL('../app/robots.ts', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /\bhost\s*:/)
  assert.match(source, /buildRobots\(/)
})
