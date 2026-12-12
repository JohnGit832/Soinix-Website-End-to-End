import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionLabel } from '@/components/distribution/kit'
import { PathGlyph } from '@/components/distribution/diagrams'
import { TechLabel } from '@/components/intel/primitives'
import { KnowledgeMap } from '@/components/blog/knowledge-map'
import { ArticleCard, ArticleRow, FeatureCard } from '@/components/blog/article-card'
import {
  B2B_SECTORS,
  DISTRIBUTIONS,
  DISTRIBUTION_ORDER,
  INDUSTRY_DESCRIPTIONS,
  INDUSTRY_TAXONOMY,
  PRIMARY_INDUSTRIES,
  SERIES,
  SERIES_ORDER,
  TOPICS,
  postHref,
  type PostSummary,
  type SeriesSlug,
  type TopicSlug,
} from '@/lib/blog-taxonomy'

export const libraryHref = (params: Record<string, string>) => `/blog?${new URLSearchParams(params).toString()}#library`

function SectionHead({ id, label, title, body, className }: { id: string; label: string; title: string; body?: string; className?: string }) {
  return (
    <div className={cn('grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12', className)}>
      <div className="flex flex-col gap-6 lg:col-span-7">
        <SectionLabel>{label}</SectionLabel>
        <h2 id={id} className="text-display text-balance font-medium text-background">
          {title}
        </h2>
      </div>
      {body ? <p className="text-pretty text-[16.5px] leading-relaxed text-background/65 lg:col-span-5 lg:pt-10">{body}</p> : null}
    </div>
  )
}

function Count({ n }: { n: number }) {
  return (
    <span className="font-mono text-[11px] tabular-nums text-background/50">
      {n ? `${n} ${n === 1 ? 'entry' : 'entries'}` : 'In preparation'}
    </span>
  )
}

export function BlogHero({ total }: { total: number }) {
  return (
    <section aria-labelledby="blog-heading" className="surface-cream relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="container-site relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-background/55">
              <li><Link href="/" className="hover:text-background">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-background">Blog</li>
            </ol>
          </nav>
          <h1 id="blog-heading" className="text-hero text-balance font-medium text-background">
            Modern Distribution Intelligence
          </h1>
          <p className="text-lede max-w-2xl text-pretty text-background/70">
            Research, video guides and analysis on how financial services and B2B firms are discovered, chosen and grown
            across AI search, paid media and direct outreach.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#library"
              className="inline-flex h-12 items-center gap-2.5 rounded-[4px] bg-background px-5 text-[15px] font-medium text-ink transition-opacity hover:opacity-90"
            >
              Explore the library
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="#discovery"
              className="inline-flex h-12 items-center gap-2.5 rounded-[4px] border border-background/25 px-5 text-[15px] font-medium text-background transition-colors hover:border-background/60"
            >
              AI Search by Industry
            </Link>
          </div>
          <dl className="grid max-w-xl grid-cols-3 gap-6 border-t border-background/20 pt-6">
            {DISTRIBUTION_ORDER.map((d) => (
              <div key={d} className="flex flex-col gap-1">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/50">{DISTRIBUTIONS[d].short}</dt>
                <dd className="text-[15px] font-medium text-background">{DISTRIBUTIONS[d].role}</dd>
              </div>
            ))}
          </dl>
          <p className="sr-only">{total} published entries.</p>
        </div>
        <div className="lg:col-span-5">
          <KnowledgeMap />
        </div>
      </div>
    </section>
  )
}

export function FeaturedSection({ post }: { post: PostSummary }) {
  return (
    <section aria-labelledby="featured-heading" className="surface-white py-16 md:py-24">
      <div className="container-site flex flex-col gap-10">
        <SectionLabel>Featured</SectionLabel>
        <h2 id="featured-heading" className="sr-only">Featured</h2>
        <FeatureCard post={post} />
      </div>
    </section>
  )
}

export function BrowseByDistribution({ posts }: { posts: PostSummary[] }) {
  return (
    <section aria-labelledby="distribution-heading" className="surface-teal on-dark relative overflow-hidden py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <div className="container-site relative flex flex-col gap-12">
        <SectionHead
          id="distribution-heading"
          label="Browse by Distribution"
          title="Three ways firms enter a market."
          body="Every entry belongs to one primary distribution path. Start with the question you are trying to answer: how you are found, how you create demand, or how you reach specific accounts."
        />
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-background/12 bg-background/12 md:grid-cols-3">
          {DISTRIBUTION_ORDER.map((slug) => {
            const d = DISTRIBUTIONS[slug]
            const n = posts.filter((p) => p.distribution === slug).length
            return (
              <li key={slug} className="flex bg-ink">
                <Link href={libraryHref({ distribution: slug })} className="group/d flex w-full flex-col gap-6 p-6 transition-colors hover:bg-background/[0.05] lg:p-8">
                  <div className="flex items-center justify-between">
                    <TechLabel tone="signal">{d.label}</TechLabel>
                    <ArrowRight aria-hidden="true" className="size-4 text-background/40 transition-transform group-hover/d:translate-x-1 group-hover/d:text-background" />
                  </div>
                  <PathGlyph kind={slug} className="max-w-[220px] opacity-90" />
                  <div className="flex flex-col gap-2">
                    <p className="text-[24px] font-medium tracking-tight text-background">{d.role}</p>
                    <p className="text-pretty text-[15px] leading-relaxed text-background/60">{d.line}</p>
                  </div>
                  <div className="mt-auto flex flex-col gap-3 border-t border-background/12 pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-background/55">
                      {d.topics.slice(0, 4).map((t) => TOPICS[t]).join(' · ')}
                    </p>
                    <Count n={n} />
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function BrowseByIndustry({ posts }: { posts: PostSummary[] }) {
  return (
    <section aria-labelledby="industry-heading" className="surface-white py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <SectionHead
          id="industry-heading"
          label="Browse by Industry"
          title="Built around the markets we serve."
          body="Financial services is our deepest specialization. B2B research covers specific sectors without diluting the four industries we build for."
        />
        <ul className="flex flex-col border-t border-background/15">
          {PRIMARY_INDUSTRIES.map((slug, i) => {
            const meta = INDUSTRY_TAXONOMY[slug]
            const n = posts.filter((p) => [p.industry, ...p.secondaryIndustries].some((s) => s === slug || (slug === 'b2b' && INDUSTRY_TAXONOMY[s].group === 'b2b'))).length
            return (
              <li key={slug}>
                <Link
                  href={libraryHref({ industry: slug })}
                  className="group/row grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 border-b border-background/15 py-7 transition-colors hover:bg-background/[0.03] md:grid-cols-[3rem_minmax(0,0.8fr)_minmax(0,1.2fr)_8rem_auto] md:gap-8"
                >
                  <span className="pt-1 font-mono text-[12px] tabular-nums text-background/45">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[21px] font-medium tracking-tight text-background">{meta.label}</span>
                  <span className="col-span-2 col-start-2 text-pretty text-[15.5px] leading-relaxed text-background/65 md:col-span-1 md:col-start-3">
                    {INDUSTRY_DESCRIPTIONS[slug]}
                  </span>
                  <span className="hidden pt-1.5 md:block"><Count n={n} /></span>
                  <ArrowRight aria-hidden="true" className="col-start-3 row-start-1 mt-1.5 size-4 text-background/40 transition-transform group-hover/row:translate-x-1 group-hover/row:text-background md:col-start-5" />
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="flex flex-col gap-4">
          <TechLabel>B2B sectors</TechLabel>
          <ul className="flex flex-wrap gap-2">
            {B2B_SECTORS.map((slug) => (
              <li key={slug}>
                <Link
                  href={libraryHref({ industry: slug })}
                  className="inline-flex h-9 items-center rounded-[4px] border border-background/20 px-3 text-[13.5px] text-background/80 transition-colors hover:border-background/60 hover:text-background"
                >
                  {INDUSTRY_TAXONOMY[slug].label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function VideoGuides({ posts }: { posts: PostSummary[] }) {
  return (
    <section aria-labelledby="video-heading" className="surface-deep on-dark relative py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <SectionHead
          id="video-heading"
          label="Video Guides"
          title="Watch the reasoning, not just the conclusion."
          body="Each guide pairs a recorded walkthrough with a written companion, full transcript and the questions buyers actually ask."
        />
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}><ArticleCard post={p} /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function SeriesRoadmap({ series, published }: { series: SeriesSlug; published: Set<string> }) {
  const s = SERIES[series]
  return (
    <ol className="flex flex-col border-t border-background/15">
      {s.entries.map((entry, i) => {
        const live = published.has(entry.slug)
        const inner = (
          <>
            <span className="font-mono text-[12px] tabular-nums text-background/45">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex flex-col gap-1">
              <span className={cn('text-pretty text-[17px] font-medium leading-snug tracking-tight', live ? 'text-background' : 'text-background/60')}>
                {entry.title}
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/45">{INDUSTRY_TAXONOMY[entry.industry].short}</span>
            </span>
            <span className={cn('font-mono text-[10.5px] uppercase tracking-[0.14em]', live ? 'text-signal' : 'text-background/40')}>
              {live ? 'Read' : 'In preparation'}
            </span>
          </>
        )
        const row = 'grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-background/15 py-5'
        return (
          <li key={entry.slug}>
            {live ? (
              <Link href={postHref(entry.slug)} className={cn(row, 'transition-colors hover:bg-background/[0.04]')}>{inner}</Link>
            ) : (
              <div className={row}>{inner}</div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

export function DiscoveryFeature({ posts, published }: { posts: PostSummary[]; published: Set<string> }) {
  const series = SERIES['ai-search-by-industry']
  return (
    <section id="discovery" aria-labelledby="discovery-heading" className="surface-deep on-dark relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <div className="container-site relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionLabel>AEO &amp; AI Search</SectionLabel>
          <h2 id="discovery-heading" className="text-display text-balance font-medium text-background">
            How discovery is changing.
          </h2>
          <p className="text-pretty text-[16.5px] leading-relaxed text-background/65">
            Buyers increasingly ask AI systems which firm to trust before they ever visit a website. This series examines,
            industry by industry, how those systems interpret expertise, which signals they rely on, and what it takes to
            become a trusted answer.
          </p>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-background/12 bg-background/12 sm:grid-cols-3">
            {[
              ['Current state', 'How firms are found today'],
              ['Competitive state', 'How competitors are framed'],
              ['Future state', 'What AI answers will reward'],
            ].map(([k, v]) => (
              <li key={k} className="flex flex-col gap-2 bg-ink p-4">
                <TechLabel tone="signal">{k}</TechLabel>
                <span className="text-[14px] leading-snug text-background/75">{v}</span>
              </li>
            ))}
          </ul>
          <Link href={libraryHref({ distribution: 'organic' })} className="inline-flex items-center gap-2 text-[15px] font-medium text-background hover:underline">
            All organic distribution research
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="flex flex-col gap-10 lg:col-span-7">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <TechLabel tone="bright">Series / {series.title}</TechLabel>
              <span className="font-mono text-[11px] tabular-nums text-background/50">
                {series.entries.filter((e) => published.has(e.slug)).length}/{series.entries.length}
              </span>
            </div>
            <SeriesRoadmap series="ai-search-by-industry" published={published} />
          </div>
          {posts.length ? (
            <ul className="flex flex-col">
              {posts.map((p) => <ArticleRow key={p.slug} post={p} />)}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export function IndustryIntelligence({
  id,
  label,
  title,
  body,
  posts,
  filter,
}: {
  id: string
  label: string
  title: string
  body: string
  posts: PostSummary[]
  filter: Record<string, string>
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="surface-white py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <SectionHead id={`${id}-heading`} label={label} title={title} body={body} />
        <ul className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <li key={p.slug}><ArticleCard post={p} /></li>)}
        </ul>
        <Link href={libraryHref(filter)} className="inline-flex items-center gap-2 self-start text-[15px] font-medium text-background hover:underline">
          View all
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  )
}

export function SeriesSection({ published }: { published: Set<string> }) {
  const rest = SERIES_ORDER.filter((s) => s !== 'ai-search-by-industry')
  return (
    <section aria-labelledby="series-heading" className="surface-cream py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <SectionHead
          id="series-heading"
          label="Editorial Series"
          title="Each distribution path, one industry at a time."
          body="Series apply the same analytical structure to every market, so you can compare how distribution works across industries."
        />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {rest.map((slug) => (
            <div key={slug} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <TechLabel>{DISTRIBUTIONS[SERIES[slug].distribution].label}</TechLabel>
                <h3 className="text-[24px] font-medium tracking-tight text-background">{SERIES[slug].title}</h3>
                <p className="text-pretty text-[15px] leading-relaxed text-background/65">{SERIES[slug].description}</p>
              </div>
              <SeriesRoadmap series={slug} published={published} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TopicIndex({ posts }: { posts: PostSummary[] }) {
  const count = (t: TopicSlug) => posts.filter((p) => p.topics.includes(t)).length
  return (
    <section aria-labelledby="topics-heading" className="surface-white py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <SectionHead id="topics-heading" label="Explore by Topic" title="Every topic, mapped to the distribution path it serves." />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {DISTRIBUTION_ORDER.map((d) => (
            <div key={d} className="flex flex-col gap-4 border-t border-background/20 pt-5">
              <TechLabel tone="bright">{DISTRIBUTIONS[d].label}</TechLabel>
              <ul className="flex flex-col">
                {DISTRIBUTIONS[d].topics.map((t) => (
                  <li key={t}>
                    <Link
                      href={libraryHref({ topic: t })}
                      className="group/t flex items-center justify-between gap-4 border-b border-background/10 py-3 text-[15.5px] text-background/80 transition-colors hover:text-background"
                    >
                      {TOPICS[t]}
                      <span className="flex items-center gap-3">
                        {count(t) ? <span className="font-mono text-[11px] tabular-nums text-background/45">{count(t)}</span> : null}
                        <ArrowUpRight aria-hidden="true" className="size-3.5 text-background/35 transition-transform group-hover/t:-translate-y-0.5 group-hover/t:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
