export type Crumb = { label: string; href?: string }

export type BreadcrumbList = {
  '@context': 'https://schema.org'
  '@type': 'BreadcrumbList'
  itemListElement: { '@type': 'ListItem'; position: number; name: string; item: string }[]
}

/**
 * Resolves an internal href (root-relative, absolute, protocol-relative or bare host) to the
 * canonical URL on `origin`. Returns null for external, non-HTTP or malformed values so the
 * crumb is dropped instead of emitting an invalid `item`.
 */
export function canonicalBreadcrumbUrl(href: string, origin: string): string | null {
  const raw = href.trim()
  if (!raw) return null

  const site = new URL(origin)
  const bareHost = site.hostname.replace(/^www\./, '')
  const withScheme = new RegExp(`^(www\\.)?${bareHost.replace(/\./g, '\\.')}(?=[/?#]|$)`, 'i').test(raw)
    ? `https://${raw}`
    : raw

  let url: URL
  try {
    url = new URL(withScheme, site)
  } catch {
    return null
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  if (url.hostname.replace(/^www\./, '') !== bareHost) return null
  if (url.username || url.password || (url.port && url.port !== site.port)) return null

  const path = url.pathname.replace(/\/{2,}/g, '/')
  if (/:\/\/|%3a%2f%2f/i.test(path) || path.toLowerCase().includes(`/${bareHost}/`) || path.toLowerCase().endsWith(`/${bareHost}`)) {
    return null
  }

  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path
  const base = site.origin
  return trimmed === '/' || trimmed === '' ? base : `${base}${trimmed}`
}

/**
 * Google requires every ListItem to have a name and an `item` URL, and a trail needs at least
 * two steps to be useful. Crumbs without a valid internal URL (navigation-only categories such
 * as "Capabilities") are dropped, duplicates collapse to the first occurrence, positions are
 * renumbered, and null is returned when fewer than two valid items remain.
 */
export function buildBreadcrumbList(items: Crumb[], origin: string): BreadcrumbList | null {
  const seen = new Set<string>()
  const valid = items.flatMap((crumb) => {
    const name = crumb.label?.replace(/\s+/g, ' ').trim()
    if (!name || !crumb.href) return []
    const url = canonicalBreadcrumbUrl(crumb.href, origin)
    if (!url || seen.has(url)) return []
    seen.add(url)
    return [{ name, url }]
  })

  if (valid.length < 2) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: valid.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })),
  }
}
