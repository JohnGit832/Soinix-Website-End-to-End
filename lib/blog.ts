import type { Capability } from '@/lib/site'

export type BlogCategory = { slug: string; title: string; description: string }

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: 'aeo-ai-search', title: 'AEO & AI Search', description: 'How firms become understood, retrieved and cited by answer engines.' },
  { slug: 'organic-distribution', title: 'Organic Distribution', description: 'Discoverability, authority and inbound demand.' },
  { slug: 'paid-distribution', title: 'Paid Distribution', description: 'Meta, YouTube and Google Ads as demand systems.' },
  { slug: 'direct-distribution', title: 'Direct Distribution', description: 'Market intelligence, account access and cold email.' },
  { slug: 'wealth-management', title: 'Wealth Management & RIAs', description: 'Organic growth for independent RIAs and wealth firms.' },
  { slug: 'financial-advisors', title: 'Financial Advisors', description: 'Building an advisor’s own name and client base.' },
  { slug: 'commercial-insurance', title: 'Commercial Insurance', description: 'New commercial demand and producer pipeline.' },
  { slug: 'b2b', title: 'B2B', description: 'Demand generation and client acquisition for complex sales.' },
  { slug: 'seo', title: 'SEO', description: 'Technical, on-page and commercial search.' },
  { slug: 'market-intelligence', title: 'Market Intelligence', description: 'TAM, account intelligence and trigger events.' },
]

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }

export type BlogPost = {
  slug: string
  title: string
  /** Optional SEO title when it should differ from the H1. */
  metaTitle?: string
  description: string
  standfirst: string
  category: BlogCategory['slug']
  author: { name: string; role?: string; url?: string }
  /** ISO date, e.g. 2026-01-15 */
  publishedAt: string
  updatedAt?: string
  featured?: boolean
  capabilities: Capability['slug'][]
  /** Industry page hrefs from INDUSTRIES. */
  industries: string[]
  related?: string[]
  references?: { label: string; href: string }[]
  /** Set false to publish without indexing. Defaults to indexable. */
  index?: boolean
  body: BlogBlock[]
}

/**
 * Approved, published articles only. Add posts here as they are written and reviewed.
 * Never add placeholder posts, invented authors, dates, statistics or quotes.
 */
export const POSTS: BlogPost[] = []

export function getPosts() {
  return [...POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getPost(slug: string) {
  return POSTS.find((post) => post.slug === slug)
}

export function getFeaturedPost() {
  const posts = getPosts()
  return posts.find((post) => post.featured) ?? posts[0]
}

export function getCategory(slug: string) {
  return BLOG_CATEGORIES.find((category) => category.slug === slug)
}

export function readingMinutes(post: BlogPost) {
  const words = post.body
    .map((block) => (block.type === 'list' ? block.items.join(' ') : block.text))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 230))
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function getRelatedPosts(post: BlogPost, limit = 3) {
  const explicit = (post.related ?? []).map(getPost).filter((p): p is BlogPost => Boolean(p))
  const sameCategory = getPosts().filter((p) => p.slug !== post.slug && p.category === post.category)
  return [...new Map([...explicit, ...sameCategory].map((p) => [p.slug, p])).values()].slice(0, limit)
}
