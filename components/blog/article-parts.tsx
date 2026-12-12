import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { TechLabel } from '@/components/intel/primitives'
import { ArticleCard } from '@/components/blog/article-card'
import {
  DISTRIBUTIONS,
  INDUSTRY_TAXONOMY,
  type DistributionSlug,
  type IndustrySlug,
  type PostSummary,
} from '@/lib/blog-taxonomy'

export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <section aria-labelledby="takeaways-heading" className="flex flex-col gap-5 rounded-[4px] border border-background/15 p-6 md:p-8">
      <h2 id="takeaways-heading" className="font-mono text-[11px] uppercase tracking-[0.16em] text-background">Key takeaways</h2>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item} className="flex gap-4 text-pretty text-[16px] leading-relaxed text-background/85">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-background" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function QueryExamples({ queries }: { queries: { query: string; context?: string }[] }) {
  return (
    <figure className="my-2 flex flex-col overflow-hidden rounded-[4px] border border-background/15">
      <figcaption className="flex items-center justify-between gap-4 border-b border-background/15 bg-background/[0.04] px-5 py-3">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background">What buyers ask AI systems</span>
        <span className="font-mono text-[10.5px] tabular-nums text-background/50">{queries.length} queries</span>
      </figcaption>
      <ol className="flex flex-col">
        {queries.map((q, i) => (
          <li key={q.query} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-background/10 px-5 py-4 last:border-b-0">
            <span className="font-mono text-[11px] tabular-nums text-background/45">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex flex-col gap-1">
              <q className="text-pretty text-[16px] font-medium leading-snug text-background before:content-none after:content-none">{q.query}</q>
              {q.context ? <span className="text-[14px] leading-relaxed text-background/60">{q.context}</span> : null}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export function StateFramework({ states }: { states: { current: string; competitive: string; future: string } }) {
  const rows = [
    ['Current state', 'How firms are found today', states.current],
    ['Competitive state', 'How competitors are framed', states.competitive],
    ['Future state', 'What AI answers will reward', states.future],
  ] as const
  return (
    <figure className="my-2 flex flex-col gap-4">
      <figcaption className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background">Discovery state framework</figcaption>
      <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-background/15 bg-background/15 md:grid-cols-3">
        {rows.map(([label, sub, body], i) => (
          <li key={label} className="flex flex-col gap-3 bg-ink p-5">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-0.5 w-6 bg-background" style={{ opacity: 0.35 + i * 0.3 }} />
              <TechLabel tone="bright">{label}</TechLabel>
            </span>
            <span className="text-[13px] text-background/55">{sub}</span>
            <p className="text-pretty text-[15px] leading-relaxed text-background/85">{body}</p>
          </li>
        ))}
      </ol>
    </figure>
  )
}

/** Educational, mid-article bridge to the matching capability. Not a sales block. */
export function CapabilityCta({ distribution }: { distribution: DistributionSlug }) {
  const d = DISTRIBUTIONS[distribution]
  return (
    <aside className="my-2 flex flex-col gap-4 border-l-2 border-background py-1 pl-6">
      <TechLabel tone="bright">{d.cta.eyebrow}</TechLabel>
      <p className="text-pretty text-[19px] font-medium leading-snug tracking-tight text-background">{d.cta.title}</p>
      <p className="text-pretty text-[15px] leading-relaxed text-background/65">{d.cta.body}</p>
      <Link href={d.capabilityHref} className="inline-flex items-center gap-2 self-start text-[15px] font-medium text-background underline-offset-4 hover:underline">
        How {d.label.toLowerCase()} works
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </aside>
  )
}

export function Transcript({ markdown }: { markdown: string }) {
  return (
    <details id="transcript" className="group scroll-mt-24 rounded-[4px] border border-background/15">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 text-[16px] font-medium text-background [&::-webkit-details-marker]:hidden">
        Full transcript
        <span aria-hidden="true" className="font-mono text-[18px] text-background/50 transition-transform group-open:rotate-45">+</span>
      </summary>
      <Content markdown={markdown} className="article-prose max-h-[70vh] overflow-y-auto border-t border-background/15 px-5 py-6" />
    </details>
  )
}

export function ArticleFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="flex scroll-mt-24 flex-col gap-6">
      <h2 id="faq-heading" className="text-[28px] font-medium tracking-tight text-background">Frequently asked questions</h2>
      <div className="flex flex-col border-t border-background/15">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-background/15">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium text-background [&::-webkit-details-marker]:hidden">
              {item.q}
              <span aria-hidden="true" className="font-mono text-[18px] text-background/50 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-6 text-pretty text-[16px] leading-relaxed text-background/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Sources({ items }: { items: { label: string; url: string }[] }) {
  return (
    <section aria-labelledby="sources-heading" className="flex flex-col gap-4">
      <h2 id="sources-heading" className="font-mono text-[11px] uppercase tracking-[0.16em] text-background">Sources and references</h2>
      <ol className="flex flex-col gap-2">
        {items.map((s, i) => (
          <li key={s.url} className="flex gap-3 text-[14.5px] leading-relaxed">
            <span className="font-mono text-[11px] tabular-nums text-background/45">{i + 1}.</span>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-background/75 underline decoration-background/30 underline-offset-4 hover:text-background">
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function RelatedPaths({ distribution, industries }: { distribution: DistributionSlug; industries: IndustrySlug[] }) {
  const d = DISTRIBUTIONS[distribution]
  const pages = [...new Map(industries.map((s) => [INDUSTRY_TAXONOMY[s].href, INDUSTRY_TAXONOMY[s]])).values()]
  const links = [
    { label: 'Capability', title: d.label, href: d.capabilityHref },
    ...pages.map((i) => ({ label: 'Industry', title: i.primary ? i.label : 'B2B', href: i.href })),
  ]
  return (
    <section aria-labelledby="paths-heading" className="flex flex-col gap-4">
      <h2 id="paths-heading" className="font-mono text-[11px] uppercase tracking-[0.16em] text-background">Related at Soinix</h2>
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-background/15 bg-background/15 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href} className="flex bg-ink">
            <Link href={l.href} className="group/l flex w-full items-center justify-between gap-4 p-5 transition-colors hover:bg-background/[0.04]">
              <span className="flex flex-col gap-1">
                <TechLabel>{l.label}</TechLabel>
                <span className="text-[16px] font-medium text-background">{l.title}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4 text-background/40 transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function AuthorCard({ name, role, bio, avatar }: { name: string; role?: string; bio?: string; avatar?: string }) {
  return (
    <section aria-label="About the author" className="flex gap-5 border-t border-background/15 pt-8">
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatar} alt="" className="size-14 shrink-0 rounded-[4px] object-cover" />
      ) : null}
      <div className="flex flex-col gap-1.5">
        <p className="text-[16px] font-medium text-background">{name}</p>
        {role ? <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-background/55">{role}</p> : null}
        {bio ? <p className="mt-1 text-pretty text-[15px] leading-relaxed text-background/65">{bio}</p> : null}
      </div>
    </section>
  )
}

export function RelatedIntelligence({ posts }: { posts: PostSummary[] }) {
  return (
    <section aria-labelledby="related-heading" className="surface-cream py-20 md:py-24">
      <div className="container-site flex flex-col gap-10">
        <div className="flex items-end justify-between gap-6">
          <h2 id="related-heading" className="text-display text-balance font-medium text-background">Related intelligence</h2>
          <Link href="/blog#library" className="hidden items-center gap-2 text-[15px] font-medium text-background hover:underline md:inline-flex">
            Full library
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
