'use client'

import { Suspense, useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ResourceCard } from '@/components/resources/resource-card'
import {
  RESOURCE_CATEGORIES,
  RESOURCE_LEVELS,
  RESOURCE_TYPES,
  type ResourceSummary,
} from '@/lib/resources-taxonomy'

type Filters = { q: string; category: string; type: string; level: string }

function applyFilters(resources: ResourceSummary[], f: Filters) {
  const q = f.q.trim().toLowerCase()
  return resources.filter((r) => {
    if (f.category && !r.categories.includes(f.category as never)) return false
    if (f.type && r.resourceType !== f.type) return false
    if (f.level && r.level !== f.level) return false
    if (q) {
      const hay = [r.title, r.description, ...r.tags].join(' ').toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
}

function Grid({ resources }: { resources: ResourceSummary[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {resources.map((r) => (
        <li key={r.slug}>
          <ResourceCard resource={r} />
        </li>
      ))}
    </ul>
  )
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: Record<string, string>
  onChange: (v: string) => void
}) {
  const used = Object.entries(options)
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/55">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 min-w-40 rounded-[4px] border border-background/25 bg-transparent px-3 text-[14.5px] text-background focus:border-background focus:outline-none"
      >
        <option value="">All</option>
        {used.map(([slug, name]) => (
          <option key={slug} value={slug}>
            {name}
          </option>
        ))}
      </select>
    </label>
  )
}

function Library({ resources }: { resources: ResourceSummary[] }) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const filters: Filters = {
    q: params.get('q') ?? '',
    category: params.get('category') ?? '',
    type: params.get('type') ?? '',
    level: params.get('level') ?? '',
  }
  const results = useMemo(() => applyFilters(resources, filters), [resources, filters.q, filters.category, filters.type, filters.level]) // eslint-disable-line react-hooks/exhaustive-deps

  const present = <T extends string>(map: Record<T, string>, pick: (r: ResourceSummary) => T[]) => {
    const seen = new Set(resources.flatMap(pick))
    return Object.fromEntries(Object.entries(map).filter(([k]) => seen.has(k as T))) as Record<string, string>
  }

  const update = (key: keyof Filters, value: string) => {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const qs = next.toString()
    router.replace(`${pathname}${qs ? `?${qs}` : ''}#library`, { scroll: false })
  }
  const active = Object.values(filters).some(Boolean)

  return (
    <div className="flex flex-col gap-10">
      <div role="search" className="flex flex-col gap-4 border-b border-background/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <label className="flex flex-1 flex-col gap-1.5 lg:max-w-sm">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/55">Search</span>
          <span className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-background/50" />
            <input
              type="search"
              defaultValue={filters.q}
              onChange={(e) => update('q', e.target.value)}
              placeholder="Claude, agents, security"
              className="h-11 w-full rounded-[4px] border border-background/25 bg-transparent pl-9 pr-3 text-[14.5px] text-background placeholder:text-background/45 focus:border-background focus:outline-none"
            />
          </span>
        </label>
        <div className="flex flex-wrap items-end gap-3">
          <FilterSelect label="Topic" value={filters.category} options={present(RESOURCE_CATEGORIES, (r) => r.categories)} onChange={(v) => update('category', v)} />
          <FilterSelect label="Format" value={filters.type} options={present(RESOURCE_TYPES, (r) => [r.resourceType])} onChange={(v) => update('type', v)} />
          <FilterSelect label="Level" value={filters.level} options={present(RESOURCE_LEVELS, (r) => [r.level])} onChange={(v) => update('level', v)} />
          {active ? (
            <button
              type="button"
              onClick={() => router.replace(`${pathname}#library`, { scroll: false })}
              className="inline-flex h-11 items-center gap-1.5 rounded-[4px] px-3 text-[14px] text-background/70 hover:bg-background/5 hover:text-background"
            >
              <X aria-hidden="true" className="size-4" />
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <p aria-live="polite" className="font-mono text-[11px] uppercase tracking-[0.14em] text-background/55">
        {results.length} {results.length === 1 ? 'resource' : 'resources'}
      </p>

      {results.length ? (
        <Grid resources={results} />
      ) : (
        <div className="flex flex-col items-start gap-3 rounded-[4px] border border-dashed border-background/25 p-8">
          <p className="text-[17px] font-medium text-background">No resources match those filters yet.</p>
          <p className="text-[15px] text-background/70">New guides are added regularly. Clear the filters to see everything available today.</p>
        </div>
      )}
    </div>
  )
}

export function ResourceLibrary({ resources }: { resources: ResourceSummary[] }) {
  return (
    <section id="library" aria-labelledby="library-heading" className={cn('surface-white scroll-mt-20 py-16 md:py-24')}>
      <div className="container-site flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-background/55">The library</p>
          <h2 id="library-heading" className="text-display font-medium text-background">Every free resource</h2>
        </div>
        <Suspense fallback={<Grid resources={resources} />}>
          <Library resources={resources} />
        </Suspense>
      </div>
    </section>
  )
}
