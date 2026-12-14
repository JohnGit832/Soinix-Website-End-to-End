import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ResourceCover } from '@/components/resources/resource-cover'
import { RESOURCE_CATEGORIES, RESOURCE_LEVELS, RESOURCE_TYPES, type ResourceSummary } from '@/lib/resources-taxonomy'

export function resourceMeta(r: ResourceSummary) {
  const parts = [RESOURCE_TYPES[r.resourceType], RESOURCE_LEVELS[r.level]]
  if (r.pages && r.format) parts.push(`${r.pages}-page ${r.format}`)
  else parts.push(`${r.readingMinutes} min read`)
  return parts
}

export function ResourceCard({ resource }: { resource: ResourceSummary }) {
  return (
    <article className="group relative flex flex-col gap-5">
      {resource.image ? (
        <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-muted">
          <Image src={resource.image} alt={resource.imageAlt ?? ''} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
      ) : (
        <ResourceCover resource={resource} className="transition-transform duration-500 ease-system group-hover:-translate-y-1" />
      )}
      <div className="flex flex-col gap-3">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/55">
          {resource.categories.slice(0, 2).map((c) => RESOURCE_CATEGORIES[c]).join(' / ')}
        </p>
        <h3 className="text-pretty text-[22px] font-medium leading-snug tracking-tight text-background">
          <Link href={resource.href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {resource.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-pretty text-[15px] leading-relaxed text-background/70">{resource.description}</p>
        <div className="flex items-center justify-between gap-4 border-t border-background/15 pt-3">
          <p className="font-mono text-[11px] text-background/60">{resourceMeta(resource).join(' · ')}</p>
          <ArrowRight aria-hidden="true" className="size-4 text-background transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </article>
  )
}
