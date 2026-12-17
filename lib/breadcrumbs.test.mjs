import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildBreadcrumbList, canonicalBreadcrumbUrl } from './breadcrumbs.ts'

const ORIGIN = 'https://soinix.com'
const url = (href) => canonicalBreadcrumbUrl(href, ORIGIN)
const build = (items) => buildBreadcrumbList(items, ORIGIN)

test('root-relative paths resolve to canonical absolute URLs', () => {
  assert.equal(url('/'), 'https://soinix.com')
  assert.equal(url('/about'), 'https://soinix.com/about')
  assert.equal(url('/about/'), 'https://soinix.com/about')
  assert.equal(url('/blog//post'), 'https://soinix.com/blog/post')
  assert.equal(url('/about?ref=nav#team'), 'https://soinix.com/about')
})

test('absolute internal URLs are normalized to the canonical origin', () => {
  assert.equal(url('https://soinix.com'), 'https://soinix.com')
  assert.equal(url('https://soinix.com/'), 'https://soinix.com')
  assert.equal(url('https://soinix.com/b2b/'), 'https://soinix.com/b2b')
  assert.equal(url('http://soinix.com/b2b'), 'https://soinix.com/b2b')
  assert.equal(url('https://www.soinix.com/b2b'), 'https://soinix.com/b2b')
  assert.equal(url('HTTPS://SOINIX.COM/b2b'), 'https://soinix.com/b2b')
  assert.equal(url('//soinix.com/b2b'), 'https://soinix.com/b2b')
  assert.equal(url('soinix.com/b2b'), 'https://soinix.com/b2b')
})

test('malformed, duplicated-domain, external and non-HTTP URLs are rejected', () => {
  for (const bad of [
    '',
    '   ',
    'https://soinix.comhttps://soinix.com/b2b',
    'https://soinix.com/https://soinix.com/b2b',
    'https://soinix.com/soinix.com/b2b',
    '/soinix.com/b2b',
    '/https://soinix.com',
    'https://soinix.com/https%3A%2F%2Fsoinix.com',
    'https://example.com/b2b',
    'https://soinix.com.evil.com/b2b',
    'mailto:hello@soinix.com',
    'javascript:alert(1)',
    'https://user:pass@soinix.com/b2b',
    'https://soinix.com:8080/b2b',
  ]) {
    assert.equal(url(bad), null, `expected ${JSON.stringify(bad)} to be rejected`)
  }
})

test('builds a sequential list with name and item on every ListItem', () => {
  const list = build([
    { label: 'Home', href: '/' },
    { label: 'Blog', href: 'https://soinix.com/blog/' },
    { label: 'A Post', href: '/blog/a-post' },
  ])
  assert.deepEqual(list, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://soinix.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://soinix.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'A Post', item: 'https://soinix.com/blog/a-post' },
    ],
  })
})

test('drops navigation-only and invalid crumbs and renumbers positions', () => {
  const list = build([
    { label: 'Home', href: '/' },
    { label: 'Capabilities' },
    { label: '  ', href: '/ignored' },
    { label: 'Bad', href: 'https://soinix.comhttps://soinix.com/x' },
    { label: 'Direct Distribution', href: '/direct-distribution' },
  ])
  assert.deepEqual(
    list.itemListElement.map((i) => [i.position, i.name, i.item]),
    [
      [1, 'Home', 'https://soinix.com'],
      [2, 'Direct Distribution', 'https://soinix.com/direct-distribution'],
    ],
  )
})

test('duplicate URLs collapse to the first occurrence', () => {
  const list = build([
    { label: 'Home', href: '/' },
    { label: 'Home again', href: 'https://www.soinix.com/' },
    { label: 'B2B', href: '/b2b' },
    { label: 'B2B', href: '/b2b/' },
  ])
  assert.deepEqual(
    list.itemListElement.map((i) => i.item),
    ['https://soinix.com', 'https://soinix.com/b2b'],
  )
})

test('returns null when fewer than two valid items remain', () => {
  assert.equal(build([]), null)
  assert.equal(build([{ label: 'Home', href: '/' }]), null)
  assert.equal(build([{ label: 'Home', href: '/' }, { label: 'Industries' }]), null)
  assert.equal(build([{ label: 'Home', href: '/' }, { label: 'Home', href: 'https://soinix.com/' }]), null)
  assert.equal(build([{ label: 'Home', href: '/' }, { label: 'External', href: 'https://example.com' }]), null)
})

test('labels are whitespace-normalized', () => {
  const list = build([
    { label: '  Home ', href: '/' },
    { label: 'Independent\n  Insurance Agencies', href: '/insurance-agencies' },
  ])
  assert.deepEqual(list.itemListElement.map((i) => i.name), ['Home', 'Independent Insurance Agencies'])
})
