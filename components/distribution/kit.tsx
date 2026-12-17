import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CAPABILITIES, SITE, type Capability } from '@/lib/site'
import { IntelButton, IntelEyebrow, TechLabel } from '@/components/intel/primitives'

export type Surface = 'cream' | 'white' | 'teal' | 'deep'

export const SURFACE: Record<Surface, string> = {
  cream: 'surface-cream',
  white: 'surface-white',
  teal: 'surface-teal on-dark',
  deep: 'surface-deep on-dark',
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export type Crumb = { label: string; href?: string }

function canonicalUrl(href: string) {
  const path = href.split(/[?#]/)[0] || '/'
  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path
  return trimmed === '/' ? SITE.url : `${SITE.url}${trimmed}`
}

/**
 * Google requires every ListItem to carry an `item` URL. Navigation-only categories
 * (crumbs without an href, such as "Capabilities") are omitted and positions renumbered,
 * so the visible trail can keep its labels while the structured data stays valid.
 */
export function breadcrumbSchema(items: Crumb[]) {
  const seen = new Set<string>()
  const linked = items.flatMap((item) => {
    if (!item.href) return []
    const url = canonicalUrl(item.href)
    if (seen.has(url)) return []
    seen.add(url)
    return [{ name: item.label, url }]
  })

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: linked.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function serviceSchema({ name, description, href, serviceType }: { name: string; description: string; href: string; serviceType: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE.url}${href}`,
    serviceType,
    provider: ORGANIZATION_REF,
    areaServed: 'US',
    audience: [
      { '@type': 'BusinessAudience', name: 'Independent RIAs & Wealth Management Firms' },
      { '@type': 'BusinessAudience', name: 'Financial Advisors' },
      { '@type': 'BusinessAudience', name: 'Independent Commercial Insurance Agencies' },
      { '@type': 'BusinessAudience', name: 'B2B Companies' },
    ],
  }
}

export const ORGANIZATION_ID = `${SITE.url}/#organization`

export const ORGANIZATION_REF = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
}

/** Industry pages describe one service offering for one audience, distributed through the three capabilities. */
export function industryServiceSchema({ name, description, href, audience }: { name: string; description: string; href: string; audience: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE.url}${href}`,
    serviceType: 'Modern Distribution Infrastructure',
    provider: ORGANIZATION_REF,
    areaServed: 'US',
    audience: { '@type': 'BusinessAudience', name: audience },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${name} capabilities`,
      itemListElement: CAPABILITIES.map((c) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: c.title, url: `${SITE.url}${c.href}` },
      })),
    },
  }
}

export function SurfaceCrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-background/55">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link href={item.href} className="transition-colors hover:text-background">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={last ? 'text-background' : undefined}>
                  {item.label}
                </span>
              )}
              {!last ? <ChevronRight aria-hidden="true" className="size-3 text-background/35" /> : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/** Capability-page hero: cream surface, typographic left, definition right, signature diagram below. */
export function DistHero({
  crumbs,
  eyebrow,
  title,
  line,
  children,
  visual,
  secondary,
}: {
  crumbs: Crumb[]
  eyebrow: string
  title: string
  line: string
  children: React.ReactNode
  visual?: React.ReactNode
  secondary?: { label: string; href: string }
}) {
  return (
    <section aria-labelledby="hero-heading" className="surface-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-brand [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="container-site relative flex flex-col gap-14 pb-16 pt-14 md:pt-20 lg:gap-16 lg:pb-20 lg:pt-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="flex flex-col gap-7 lg:col-span-7">
            <SurfaceCrumbs items={crumbs} />
            <IntelEyebrow>{eyebrow}</IntelEyebrow>
            <h1 id="hero-heading" className="text-display-xl text-balance font-medium text-background">
              {title}
            </h1>
            <p className="text-balance text-[22px] font-medium leading-snug tracking-tight text-background md:text-[26px]">
              {line}
            </p>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="flex flex-col gap-4 text-pretty text-[16.5px] leading-relaxed text-background/70">
              {children}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <IntelButton href={SITE.bookHref}>{SITE.bookLabel}</IntelButton>
              {secondary ? (
                <IntelButton href={secondary.href} variant="ghost">
                  {secondary.label}
                </IntelButton>
              ) : null}
            </div>
          </div>
        </div>
        {visual}
      </div>
    </section>
  )
}

export function SectionLabel({ number, children }: { number?: string; children: React.ReactNode }) {
  return (
    <p className="flex items-baseline gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-background/55">
      {number ? <span className="text-[13px] tabular-nums text-background">{number}</span> : null}
      {number ? <span aria-hidden="true" className="h-px w-8 translate-y-[-3px] bg-background/30" /> : null}
      {children}
    </p>
  )
}

export function ScopeList({ label = 'Mechanisms', items }: { label?: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3 border-t border-background/15 pt-5">
      <TechLabel>{label}</TechLabel>
      <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-[14.5px] text-background/85">
            <span aria-hidden="true" className="size-1.5 shrink-0 bg-signal ring-1 ring-background/25" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Numbered full-bleed section on a homepage surface. Shared by home, capability and about pages. */
export function DistSection({
  id,
  number,
  eyebrow,
  title,
  message,
  children,
  scope,
  scopeLabel,
  tone,
  visual,
  note,
}: {
  id: string
  number?: string
  eyebrow: string
  title: string
  message?: string
  children?: React.ReactNode
  scope?: string[]
  scopeLabel?: string
  tone: Surface
  visual?: React.ReactNode
  note?: string
}) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative scroll-mt-20 py-20 md:py-28', SURFACE[tone])}>
      <div className="container-site flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionLabel number={number}>{eyebrow}</SectionLabel>
            <h2 id={headingId} className="text-display text-balance font-medium text-background">
              {title}
            </h2>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-7 lg:pt-10">
            {message ? (
              <p className="text-balance text-[21px] font-medium leading-snug tracking-tight text-background md:text-[24px]">
                {message}
              </p>
            ) : null}
            {children ? (
              <div className="flex flex-col gap-4 text-pretty text-[16px] leading-relaxed text-background/65">{children}</div>
            ) : null}
            {scope ? <ScopeList label={scopeLabel} items={scope} /> : null}
            {note ? <p className="text-[13.5px] leading-relaxed text-background/50">{note}</p> : null}
          </div>
        </div>
        {visual}
      </div>
    </section>
  )
}

export type Stage = { number: string; title: string; body: string; items?: string[]; id?: string }

/** Several numbered stages in one section, so long page architectures stay readable. */
export function StageGrid({
  id,
  tone,
  eyebrow,
  title,
  intro,
  stages,
}: {
  id: string
  tone: Surface
  eyebrow: string
  title: string
  intro?: React.ReactNode
  stages: Stage[]
}) {
  const headingId = `${id}-heading`
  const cols = stages.length >= 4 ? 'md:grid-cols-2' : stages.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative scroll-mt-20 py-20 md:py-28', SURFACE[tone])}>
      <div className="container-site flex flex-col gap-12 lg:gap-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2 id={headingId} className="text-display text-balance font-medium text-background">
              {title}
            </h2>
          </div>
          {intro ? (
            <div className="flex flex-col gap-4 text-pretty text-[16.5px] leading-relaxed text-background/65 lg:col-span-6 lg:pt-10">
              {intro}
            </div>
          ) : null}
        </div>
        <ol className={cn('grid grid-cols-1 border-t border-background/15', cols)}>
          {stages.map((stage) => (
            <li
              key={stage.number}
              id={stage.id}
              className="group/stage relative flex scroll-mt-24 flex-col gap-5 border-b border-background/15 py-8 md:px-8 md:odd:pl-0 md:[&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-background/15"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-px w-0 bg-signal transition-[width] duration-500 ease-[var(--ease-system)] group-hover/stage:w-full"
              />
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[12px] tabular-nums text-background/50">{stage.number}</span>
                <h3 className="text-balance text-[22px] font-medium leading-tight tracking-tight text-background">{stage.title}</h3>
              </div>
              <p className="max-w-xl text-pretty text-[15.5px] leading-relaxed text-background/65">{stage.body}</p>
              {stage.items ? (
                <ul className="flex flex-wrap gap-2">
                  {stage.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[3px] border border-background/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-background/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** "Paid + Direct + Organic": positions the current capability within the full model. */
export function CrossCapabilities({ current, title, body }: { current?: Capability['slug']; title: string; body: string }) {
  return (
    <section id="together" aria-labelledby="together-heading" className="surface-teal on-dark relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <div className="container-site relative flex flex-col gap-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <SectionLabel>Modern Distribution</SectionLabel>
            <h2 id="together-heading" className="text-display text-balance font-medium text-background">
              {title}
            </h2>
          </div>
          <p className="text-pretty text-[16.5px] leading-relaxed text-background/65 lg:col-span-6 lg:pt-10">{body}</p>
        </div>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-background/12 bg-background/12 md:grid-cols-3">
          {CAPABILITIES.map((cap) => {
            const active = cap.slug === current
            return (
              <li key={cap.slug} className={cn('flex', active ? 'bg-background/[0.07]' : 'bg-ink')}>
                <Link
                  href={cap.href}
                  aria-current={active ? 'page' : undefined}
                  className="group/cap flex w-full flex-col gap-6 p-6 transition-colors hover:bg-background/[0.05] lg:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <TechLabel tone={active ? 'signal' : 'muted'}>{active ? 'You are here' : cap.short}</TechLabel>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-background/40 transition-transform duration-200 group-hover/cap:translate-x-1 group-hover/cap:text-background"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-[24px] font-medium tracking-tight text-background">{cap.role}</p>
                    <p className="text-[15px] leading-relaxed text-background/60">{cap.line}</p>
                  </div>
                  <p className="mt-auto font-mono text-[11px] uppercase tracking-[0.12em] text-background/50">
                    {cap.mechanisms.join(' · ')}
                  </p>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function IndustryApplications({
  title,
  items,
}: {
  title: string
  items: { industry: string; href: string; body: string }[]
}) {
  return (
    <section id="industries" aria-labelledby="industries-heading" className="surface-white relative scroll-mt-20 py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <SectionLabel>Industry Applications</SectionLabel>
          <h2 id="industries-heading" className="text-display max-w-3xl text-balance font-medium text-background">
            {title}
          </h2>
        </div>
        <ul className="flex flex-col border-t border-background/15">
          {items.map((item, i) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group/row grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 border-b border-background/15 py-7 transition-colors hover:bg-background/[0.03] md:grid-cols-[3rem_minmax(0,0.8fr)_minmax(0,1.2fr)_auto] md:gap-8"
              >
                <span className="pt-1 font-mono text-[12px] tabular-nums text-background/45">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[21px] font-medium tracking-tight text-background">{item.industry}</span>
                <span className="col-span-2 col-start-2 text-pretty text-[15.5px] leading-relaxed text-background/65 md:col-span-1 md:col-start-3">
                  {item.body}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="col-start-3 row-start-1 mt-1.5 size-4 text-background/40 transition-transform duration-200 group-hover/row:translate-x-1 group-hover/row:text-background md:col-start-4"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function DistCta({ title, body, eyebrow = 'Distribution Strategy' }: { title: string; body: string; eyebrow?: string }) {
  return (
    <section aria-labelledby="cta-heading" className="surface-deep on-dark relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <div className="container-site relative flex flex-col gap-10 py-24 md:py-32 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-col gap-6">
          <IntelEyebrow>{eyebrow}</IntelEyebrow>
          <h2 id="cta-heading" className="text-display-xl text-balance font-medium text-background">
            {title}
          </h2>
          <p className="text-lede max-w-2xl text-pretty text-background/65">{body}</p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <IntelButton href={SITE.bookHref}>{SITE.bookLabel}</IntelButton>
          <a href={`mailto:${SITE.email}`} className="font-mono text-[11px] uppercase tracking-[0.14em] text-background/55 hover:text-background">
            {SITE.email}
          </a>
        </div>
      </div>
    </section>
  )
}

/** Light FAQ on a white surface with FAQPage schema. */
export function DistFaq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq-heading" className="surface-white relative py-20 md:py-28">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <SectionLabel>Questions</SectionLabel>
          <h2 id="faq-heading" className="text-balance text-3xl font-medium tracking-tight text-background md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="flex flex-col border-t border-background/15 lg:col-span-8">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-background/15">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-medium text-background [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="font-mono text-[18px] text-background/50 transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-3xl pb-6 text-pretty text-[16px] leading-relaxed text-background/65">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
    </section>
  )
}
