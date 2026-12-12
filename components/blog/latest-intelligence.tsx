import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionLabel } from '@/components/distribution/kit'
import { ArticleCard } from '@/components/blog/article-card'
import { getPostsFor } from '@/lib/blog'
import type { DistributionSlug, IndustrySlug } from '@/lib/blog-taxonomy'

/** Renders nothing until matching posts are published, so pages never show empty modules. */
export async function LatestIntelligence({
  distribution,
  industry,
  title = 'Latest intelligence',
}: {
  distribution?: DistributionSlug
  industry?: IndustrySlug
  title?: string
}) {
  const posts = await getPostsFor({ distribution, industry, limit: 3 })
  if (!posts.length) return null
  const params = new URLSearchParams({ ...(distribution ? { distribution } : {}), ...(industry ? { industry } : {}) }).toString()
  return (
    <section aria-labelledby="latest-intel-heading" className="surface-cream py-20 md:py-24">
      <div className="container-site flex flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <SectionLabel>From the Blog</SectionLabel>
            <h2 id="latest-intel-heading" className="text-display text-balance font-medium text-background">{title}</h2>
          </div>
          <Link href={`/blog${params ? `?${params}` : ''}#library`} className="inline-flex items-center gap-2 text-[15px] font-medium text-background hover:underline">
            View the library
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {posts.map((p) => <li key={p.slug}><ArticleCard post={p} /></li>)}
        </ul>
      </div>
    </section>
  )
}
