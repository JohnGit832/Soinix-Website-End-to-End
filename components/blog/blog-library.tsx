'use client'

import { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ArticleCard, EmptyState } from '@/components/blog/article-card'
import {
  CONTENT_TYPES,
  DISTRIBUTIONS,
  DISTRIBUTION_ORDER,
  INDUSTRY_TAXONOMY,
  TOPICS,
  matchesIndustry,
  type ContentTypeSlug,
  type DistributionSlug,
  type IndustrySlug,
  type PostSummary,
  type TopicSlug,
} from '@/lib/blog-taxonomy'

const FILTER_KEYS = ['distribution', 'industry', 'topic', 'type'] as const
type FilterKey = (typeof FILTER_KEYS)[number]

const OPTIONS: Record<FilterKey, { label: string; values: [string, string][] }> = {
  distribution: { label: 'Distribution', values: DISTRIBUTION_ORDER.map((d) => [d, DISTRIBUTIONS[d].short]) },
  industry: {
    label: 'Industry',
    values: (Object.keys(INDUSTRY_TAXONOMY) as IndustrySlug[]).map((s) => [s, INDUSTRY_TAXONOMY[s].label]),
  },
  topic: { label: 'Topic', values: (Object.keys(TOPICS) as TopicSlug[]).map((t) => [t, TOPICS[t]]) },
  type: { label: 'Format', values: (Object.keys(CONTENT_TYPES) as ContentTypeSlug[]).map((t) => [t, CONTENT_TYPES[t]]) },
}

function valid(key: FilterKey, value: string | null) {
  return value && OPTIONS[key].values.some(([v]) => v === value) ? value : ''
}

export function BlogLibrary({ posts }: { posts: PostSummary[] }) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const filters = Object.fromEntries(FILTER_KEYS.map((k) => [k, valid(k, params.get(k))])) as Record<FilterKey, string>
  const query = params.get('q') ?? ''

  const update = (key: FilterKey | 'q', value: string) => {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const qs = next.toString()
    router.replace(`${pathname}${qs ? `?${qs}` : ''}#library`, { scroll: false })
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      if (filters.distribution && p.distribution !== (filters.distribution as DistributionSlug)) return false
      if (filters.industry && !matchesIndustry(p, filters.industry as IndustrySlug)) return false
      if (filters.topic && !p.topics.includes(filters.topic as TopicSlug)) return false
      if (filters.type && p.contentType !== filters.type) return false
      if (q) {
        const hay = [p.title, p.description, p.standfirst, ...p.topics.map((t) => TOPICS[t]), INDUSTRY_TAXONOMY[p.industry].label].join(' ').toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [posts, filters.distribution, filters.industry, filters.topic, filters.type, query])

  const active = FILTER_KEYS.filter((k) => filters[k])
  const hasFilters = active.length > 0 || query

  return (
    <section id="library" aria-labelledby="library-heading" className="surface-white scroll-mt-20 border-t border-background/10 py-20 md:py-28">
      <div className="container-site flex flex-col gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-background/55">Library</p>
            <h2 id="library-heading" className="text-display text-balance font-medium text-background">Latest intelligence</h2>
          </div>
          <label className="relative flex w-full items-center lg:w-96">
            <span className="sr-only">Search the library</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 size-4 text-background/45" />
            <input
              type="search"
              defaultValue={query}
              onChange={(e) => update('q', e.target.value)}
              placeholder="Search topics, industries, channels"
              className="h-12 w-full rounded-[4px] border border-background/20 bg-transparent pl-10 pr-4 text-[15px] text-background placeholder:text-background/40 focus:border-background/60 focus:outline-none"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {FILTER_KEYS.map((key) => (
            <label key={key} className="flex flex-col gap-1.5">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/50">{OPTIONS[key].label}</span>
              <select
                value={filters[key]}
                onChange={(e) => update(key, e.target.value)}
                className={cn(
                  'h-11 w-full rounded-[4px] border bg-transparent px-3 text-[14.5px] text-background focus:border-background/60 focus:outline-none',
                  filters[key] ? 'border-background/60' : 'border-background/20',
                )}
              >
                <option value="">All</option>
                {OPTIONS[key].values.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-background/15 pb-4">
          <p aria-live="polite" className="font-mono text-[11px] uppercase tracking-[0.14em] text-background/55">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>
          {hasFilters ? (
            <div className="flex flex-wrap items-center gap-2">
              {active.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => update(k, '')}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[4px] bg-background/[0.06] px-2.5 text-[13px] text-background hover:bg-background/10"
                >
                  {OPTIONS[k].values.find(([v]) => v === filters[k])?.[1]}
                  <X aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">Remove filter</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => router.replace(`${pathname}#library`, { scroll: false })}
                className="h-8 px-2 text-[13px] text-background/60 underline-offset-4 hover:text-background hover:underline"
              >
                Clear all
              </button>
            </div>
          ) : null}
        </div>

        {results.length ? (
          <ul className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <li key={p.slug}><ArticleCard post={p} /></li>
            ))}
          </ul>
        ) : posts.length ? (
          <EmptyState
            title="Nothing matches that combination yet."
            body="Try removing a filter. New analysis is added to the library as each series progresses."
          />
        ) : (
          <EmptyState
            title="The first entries are being prepared."
            body="Our opening series examines how firms in each industry are discovered inside AI answers. Subscribe below to receive each entry when it is published."
          />
        )}
      </div>
    </section>
  )
}
