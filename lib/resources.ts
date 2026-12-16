import { cache } from 'react'
import { cms } from '@/lib/cms'
import { SITE } from '@/lib/site'
import { resourceHref, shortTitle, type ResourceSummary } from '@/lib/resources-taxonomy'

type ResourceEntries = Awaited<ReturnType<typeof cms.getEntries<'resources'>>>
export type ResourceEntry = ResourceEntries[number]
export type ResourceBlock = ResourceEntry['data']['blocks'][number]
export type ResourceAsset = ResourceEntry['data']['assets'][number]

const WORDS_PER_MINUTE = 230

function readingMinutes(entry: ResourceEntry) {
  const d = entry.data
  if (d.readingTime) return d.readingTime
  const parts: string[] = [entry.body, d.standfirst, ...d.keyTakeaways]
  for (const b of d.blocks) {
    parts.push(b.heading ?? '', b.body ?? '', b.requirements ?? '', b.verify ?? '', b.limits ?? '', b.prompt ?? '')
    parts.push(...b.steps, ...b.items, ...b.useCases.map((u) => `${u.title} ${u.body}`))
  }
  const words = parts.join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

function toSummary(entry: ResourceEntry): ResourceSummary {
  const d = entry.data
  const primary = d.assets[0]
  return {
    slug: entry.slug,
    href: resourceHref(entry.slug),
    title: d.title,
    shortTitle: shortTitle(d.title),
    description: d.cardDescription ?? d.description ?? d.standfirst,
    date: d.date ?? '',
    updated: d.updated,
    resourceType: d.resourceType,
    categories: d.categories,
    audiences: d.audiences,
    level: d.level,
    tags: d.tags ?? [],
    series: d.series,
    coverItems: d.coverItems.slice(0, 5),
    image: d.image,
    imageAlt: d.thumbnailAlt,
    featured: d.featured,
    readingMinutes: readingMinutes(entry),
    format: primary?.format,
    pages: primary?.pages,
    downloadable: d.assets.length > 0,
  }
}

/** Published entries only, newest first. Drafts never leave this module. */
export const getPublishedResourceEntries = cache(async (): Promise<ResourceEntry[]> => {
  const entries = await cms.getEntries('resources')
  return entries
    .filter((e) => e.data.status === 'published' && e.data.date)
    .sort((a, b) => (b.data.date ?? '').localeCompare(a.data.date ?? ''))
})

export const getPublishedResources = cache(async (): Promise<ResourceSummary[]> => {
  return (await getPublishedResourceEntries()).map(toSummary)
})

export async function getPublishedResource(slug: string) {
  const entry = await cms.getEntry('resources', slug)
  if (!entry || entry.data.status !== 'published' || !entry.data.date) return null
  return entry
}

/** Resolves a retired slug to its current resource so old links redirect instead of 404ing. */
export async function findResourceByAlias(slug: string) {
  const entries = await getPublishedResourceEntries()
  return entries.find((e) => e.data.aliases.includes(slug)) ?? null
}

export function getResourceSummary(entry: ResourceEntry) {
  return toSummary(entry)
}

export async function getRelatedResources(entry: ResourceEntry, limit = 3) {
  const all = await getPublishedResourceEntries()
  const others = all.filter((e) => e.slug !== entry.slug)
  const picked = entry.data.related
    .map((slug) => others.find((e) => e.slug === slug))
    .filter((e): e is ResourceEntry => Boolean(e))
  const categories = new Set(entry.data.categories)
  const scored = others
    .filter((e) => !picked.includes(e))
    .map((e) => ({ e, score: e.data.categories.filter((c) => categories.has(c)).length }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.e)
  return [...picked, ...scored].slice(0, limit).map(toSummary)
}

export function findAsset(entry: ResourceEntry, assetId: string) {
  return entry.data.assets.find((a) => a.id === assetId) ?? null
}

/** Public download URL as configured: a site path or an external https link. Null for protected assets. */
export function publicAssetHref(asset: ResourceAsset) {
  return asset.access === 'public' && asset.url ? asset.url : null
}

/** Fully qualified public URL for emails and structured data. Site paths resolve against the production domain. */
export function absolutePublicAssetUrl(asset: ResourceAsset) {
  const href = publicAssetHref(asset)
  if (!href) return null
  return href.startsWith('/') ? `${SITE.url}${href}` : href
}

/** Table of contents: every block with both an anchor and a heading. */
export function resourceToc(entry: ResourceEntry) {
  return entry.data.blocks
    .filter((b) => b.id && b.heading)
    .map((b) => ({ id: b.id as string, label: b.number ? `${b.number} ${b.heading}` : (b.heading as string) }))
}
