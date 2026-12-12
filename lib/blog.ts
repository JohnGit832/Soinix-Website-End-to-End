import { cache } from 'react'
import { cms } from '@/lib/cms'
import {
  INDUSTRY_TAXONOMY,
  matchesIndustry,
  postIndustries,
  type DistributionSlug,
  type IndustrySlug,
  type PostSummary,
} from '@/lib/blog-taxonomy'

type BlogEntries = Awaited<ReturnType<typeof cms.getEntries<'blog'>>>
export type BlogEntry = BlogEntries[number]
export type Author = NonNullable<Awaited<ReturnType<typeof cms.getEntry<'authors'>>>>

const WORDS_PER_MINUTE = 230

function readingMinutes(entry: BlogEntry) {
  const text = [entry.body, entry.data.standfirst, ...entry.data.keyTakeaways].join(' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

const getAuthors = cache(async () => {
  const authors = await cms.getEntries('authors')
  return new Map(authors.map((a) => [a.slug, a]))
})

export async function getAuthor(slug?: string) {
  if (!slug) return null
  return (await getAuthors()).get(slug) ?? null
}

function toSummary(entry: BlogEntry, authorName?: string): PostSummary {
  const d = entry.data
  return {
    slug: entry.slug,
    title: d.title,
    description: d.description ?? d.standfirst,
    standfirst: d.standfirst,
    date: d.date ?? '',
    updated: d.updated,
    distribution: d.distribution,
    industry: d.industry,
    secondaryIndustries: d.secondaryIndustries,
    topics: d.topics,
    contentType: d.contentType,
    series: d.series,
    featured: d.featured,
    image: d.image,
    readingMinutes: readingMinutes(entry),
    videoDuration: d.videoDuration,
    authorName,
  }
}

/** Published entries only, newest first. Drafts never leave this module. */
export const getPublishedEntries = cache(async (): Promise<BlogEntry[]> => {
  const entries = await cms.getEntries('blog')
  return entries
    .filter((e) => e.data.status === 'published' && e.data.date)
    .sort((a, b) => (b.data.date ?? '').localeCompare(a.data.date ?? ''))
})

export const getPublishedPosts = cache(async (): Promise<PostSummary[]> => {
  const [entries, authors] = await Promise.all([getPublishedEntries(), getAuthors()])
  return entries.map((e) => toSummary(e, e.data.author ? authors.get(e.data.author)?.data.name : undefined))
})

export async function getPublishedEntry(slug: string) {
  const entry = await cms.getEntry('blog', slug)
  if (!entry || entry.data.status !== 'published' || !entry.data.date) return null
  return entry
}

export async function getPostSummary(entry: BlogEntry) {
  const author = await getAuthor(entry.data.author)
  return toSummary(entry, author?.data.name)
}

/** Scores relatedness by explicit links, series, industry, distribution and shared topics. */
export async function getRelatedPosts(entry: BlogEntry, limit = 3) {
  const posts = await getPublishedPosts()
  const self = posts.find((p) => p.slug === entry.slug)
  if (!self) return []
  const explicit = new Set(entry.data.related)
  return posts
    .filter((p) => p.slug !== self.slug)
    .map((p) => {
      let score = explicit.has(p.slug) ? 100 : 0
      if (self.series && p.series === self.series) score += 8
      if (postIndustries(p).some((i) => postIndustries(self).includes(i))) score += 6
      else if (INDUSTRY_TAXONOMY[p.industry].group === INDUSTRY_TAXONOMY[self.industry].group) score += 2
      if (p.distribution === self.distribution) score += 4
      score += p.topics.filter((t) => self.topics.includes(t)).length * 2
      return { p, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.p.date.localeCompare(a.p.date))
    .slice(0, limit)
    .map(({ p }) => p)
}

export async function getPostsFor({
  distribution,
  industry,
  limit = 3,
}: {
  distribution?: DistributionSlug
  industry?: IndustrySlug
  limit?: number
}) {
  const posts = await getPublishedPosts()
  return posts
    .filter((p) => (!distribution || p.distribution === distribution) && (!industry || matchesIndustry(p, industry)))
    .slice(0, limit)
}

export type BodyBlock =
  | { type: 'markdown'; markdown: string }
  | { type: 'section'; id: string; title: string; markdown: string }
  | { type: 'marker'; name: 'queries' | 'state-framework' | 'capability-cta' }

const MARKERS = new Set(['queries', 'state-framework', 'capability-cta'])

export function slugifyHeading(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

/**
 * Splits the Markdown body on H2 headings so each section gets a stable anchor for the
 * table of contents. Lines like `[[queries]]` place structured components inline.
 */
export function splitBody(body: string): BodyBlock[] {
  const blocks: BodyBlock[] = []
  const used = new Map<string, number>()
  let current: { id: string; title: string; lines: string[] } | null = null
  let buffer: string[] = []

  const flush = () => {
    const markdown = buffer.join('\n').trim()
    if (current) blocks.push({ type: 'section', id: current.id, title: current.title, markdown })
    else if (markdown) blocks.push({ type: 'markdown', markdown })
    buffer = []
    current = null
  }

  for (const line of body.split('\n')) {
    const heading = /^##\s+(.+?)\s*#*$/.exec(line)
    const marker = /^\[\[([a-z-]+)\]\]\s*$/.exec(line.trim())
    if (heading && !line.startsWith('###')) {
      flush()
      const base = slugifyHeading(heading[1]) || 'section'
      const n = used.get(base) ?? 0
      used.set(base, n + 1)
      current = { id: n ? `${base}-${n}` : base, title: heading[1], lines: [] }
    } else if (marker && MARKERS.has(marker[1])) {
      // `flush` reassigns `current` in a closure, which TS control-flow narrowing cannot see.
      const keep = current as { id: string; title: string; lines: string[] } | null
      flush()
      blocks.push({ type: 'marker', name: marker[1] as 'queries' | 'state-framework' | 'capability-cta' })
      if (keep) current = { ...keep, id: `${keep.id}-cont`, title: '' }
    } else {
      buffer.push(line)
    }
  }
  flush()
  return blocks.filter((b) => b.type !== 'section' || b.title || b.markdown)
}

/** Converts `m:ss` or `h:mm:ss` into an ISO 8601 duration for VideoObject schema. */
export function isoDuration(duration?: string) {
  if (!duration) return undefined
  const parts = duration.split(':').map(Number)
  const [h, m, s] = parts.length === 3 ? parts : [0, parts[0], parts[1]]
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s ? `${s}S` : ''}` || undefined
}

export type VideoSource =
  | { kind: 'youtube'; id: string; thumbnail: string }
  | { kind: 'vimeo'; id: string; thumbnail?: string }
  | { kind: 'file'; src: string; thumbnail?: string }

export function resolveVideo(url?: string, thumbnail?: string): VideoSource | null {
  if (!url) return null
  const yt = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/.exec(url)
  if (yt) return { kind: 'youtube', id: yt[1], thumbnail: thumbnail ?? `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` }
  const vimeo = /vimeo\.com\/(?:video\/)?(\d+)/.exec(url)
  if (vimeo) return { kind: 'vimeo', id: vimeo[1], thumbnail }
  return { kind: 'file', src: url, thumbnail }
}
