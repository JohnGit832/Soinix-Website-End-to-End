import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SURFACE, SectionLabel, ScopeList, type Surface } from '@/components/distribution/kit'
import { PathGlyph } from '@/components/distribution/diagrams'
import { TechLabel } from '@/components/intel/primitives'

/** Section header shared by the modern industry sections: label + display heading left, supporting copy right. */
function SectionHead({
  headingId,
  number,
  eyebrow,
  title,
  children,
}: {
  headingId: string
  number?: string
  eyebrow: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col gap-6 lg:col-span-6">
        <SectionLabel number={number}>{eyebrow}</SectionLabel>
        <h2 id={headingId} className="text-display text-balance font-medium text-background">
          {title}
        </h2>
      </div>
      {children ? (
        <div className="flex flex-col gap-4 text-pretty text-[16.5px] leading-relaxed text-background/65 lg:col-span-6 lg:pt-10">
          {children}
        </div>
      ) : null}
    </div>
  )
}

export type IndexRow = { name: string; body: string; href?: string; linkLabel?: string }

/** Large horizontally divided rows: specializations, asset classes, industries. Links are optional per row. */
export function EditorialIndex({
  id,
  number,
  tone,
  eyebrow,
  title,
  intro,
  rows,
}: {
  id: string
  number?: string
  tone: Surface
  eyebrow: string
  title: string
  intro?: React.ReactNode
  rows: IndexRow[]
}) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative scroll-mt-20 py-20 md:py-28', SURFACE[tone])}>
      <div className="container-site flex flex-col gap-12 lg:gap-14">
        <SectionHead headingId={headingId} number={number} eyebrow={eyebrow} title={title}>
          {intro}
        </SectionHead>
        <ol className="flex flex-col border-t border-background/15">
          {rows.map((row, i) => {
            const inner = (
              <>
                <span aria-hidden="true" className="absolute left-0 top-0 h-px w-0 bg-signal transition-[width] duration-500 ease-[var(--ease-system)] group-hover/row:w-full" />
                <span className="pt-1.5 font-mono text-[12px] tabular-nums text-background/45">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-[22px] font-medium leading-tight tracking-tight text-background transition-transform duration-300 ease-[var(--ease-system)] md:text-[26px] md:group-hover/row:translate-x-1">
                  {row.name}
                </h3>
                <span className="col-span-2 col-start-2 flex flex-col gap-2 md:col-span-1 md:col-start-3">
                  <span className="text-pretty text-[15.5px] leading-relaxed text-background/65">{row.body}</span>
                  {row.href && row.linkLabel ? (
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-background/55">{row.linkLabel}</span>
                  ) : null}
                </span>
                {row.href ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="col-start-3 row-start-1 mt-2 size-4 text-background/40 transition-transform duration-200 group-hover/row:translate-x-1 group-hover/row:text-background md:col-start-4"
                  />
                ) : null}
              </>
            )
            const cls =
              'group/row relative grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 border-b border-background/15 py-7 md:grid-cols-[3rem_minmax(0,0.8fr)_minmax(0,1.2fr)_1.5rem] md:gap-8 md:py-8'
            return (
              <li key={row.name}>
                {row.href ? (
                  <Link href={row.href} className={cn(cls, 'transition-colors hover:bg-background/[0.03]')}>
                    {inner}
                  </Link>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

const CAPABILITY_ORDER = [
  { key: 'organic', index: '01', name: 'Organic Distribution', role: 'Organic creates discovery', href: '/organic-distribution' },
  { key: 'direct', index: '02', name: 'Direct Distribution', role: 'Direct creates access', href: '/direct-distribution' },
  { key: 'paid', index: '03', name: 'Paid Distribution', role: 'Paid creates demand', href: '/paid-distribution' },
] as const

export type Application = { body: string; items: string[]; link: string }

/** Organic, Direct and Paid applied to one industry, always in that order, with engagement as the shared layer. */
export function DistributionApplication({
  id = 'distribution',
  number,
  tone,
  title,
  intro,
  organic,
  direct,
  paid,
  engagement,
}: {
  id?: string
  number?: string
  tone: Surface
  title: string
  intro?: React.ReactNode
  organic: Application
  direct: Application
  paid: Application
  engagement: string
}) {
  const headingId = `${id}-heading`
  const apps = { organic, direct, paid }
  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative scroll-mt-20 py-20 md:py-28', SURFACE[tone])}>
      <div className="container-site flex flex-col gap-12 lg:gap-14">
        <SectionHead headingId={headingId} number={number} eyebrow="Modern Distribution" title={title}>
          {intro}
        </SectionHead>
        <ol className="flex flex-col border-t border-background/15">
          {CAPABILITY_ORDER.map((cap) => {
            const app = apps[cap.key]
            return (
              <li
                key={cap.key}
                className="group/cap relative grid grid-cols-1 gap-6 border-b border-background/15 py-9 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <span aria-hidden="true" className="absolute left-0 top-0 h-px w-0 bg-signal transition-[width] duration-500 ease-[var(--ease-system)] group-hover/cap:w-full" />
                <div className="flex flex-col gap-3 md:col-span-4">
                  <span className="font-mono text-[12px] tabular-nums text-background/50">{cap.index}</span>
                  <h3 className="text-[26px] font-medium leading-tight tracking-tight text-background md:text-[30px]">{cap.role}</h3>
                  <div className="hidden w-40 text-background/80 md:block">
                    <PathGlyph kind={cap.key} />
                  </div>
                </div>
                <div className="flex flex-col gap-5 md:col-span-8 md:pt-7">
                  <p className="max-w-2xl text-pretty text-[16.5px] leading-relaxed text-background/70">{app.body}</p>
                  <ul className="flex flex-wrap gap-2">
                    {app.items.map((item) => (
                      <li key={item} className="rounded-[3px] border border-background/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-background/75">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={cap.href}
                    className="group/link inline-flex w-fit items-center gap-2 text-[15px] font-medium text-background underline decoration-background/25 underline-offset-4 transition-colors hover:decoration-background"
                  >
                    {app.link}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </li>
            )
          })}
        </ol>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <TechLabel>Engagement & qualification</TechLabel>
          </div>
          <p className="text-pretty text-[15.5px] leading-relaxed text-background/65 md:col-span-8">{engagement}</p>
        </div>
      </div>
    </section>
  )
}

export type Measure = { name: string; body: string }

/** Divided editorial layout: what we operate on the left, what we measure on the right. */
export function CapacityOutcomes({
  id,
  number,
  tone,
  eyebrow,
  title,
  children,
  support,
  supportLabel = 'Work we manage',
  measures,
  note,
}: {
  id: string
  number?: string
  tone: Surface
  eyebrow: string
  title: string
  children?: React.ReactNode
  support: string[]
  supportLabel?: string
  measures: Measure[]
  note?: string
}) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={cn('relative scroll-mt-20 overflow-hidden py-20 md:py-28', SURFACE[tone])}>
      {tone === 'teal' || tone === 'deep' ? <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" /> : null}
      <div className="container-site relative flex flex-col gap-12 lg:gap-14">
        <SectionHead headingId={headingId} number={number} eyebrow={eyebrow} title={title}>
          {children}
        </SectionHead>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <ScopeList label={supportLabel} items={support} />
            {note ? <p className="text-[13.5px] leading-relaxed text-background/55">{note}</p> : null}
          </div>
          <div className="flex flex-col gap-4 lg:col-span-7">
            <TechLabel>What we measure</TechLabel>
            <dl className="grid grid-cols-1 border-t border-background/15 sm:grid-cols-2">
              {measures.map((m) => (
                <div key={m.name} className="flex flex-col gap-1.5 border-b border-background/15 py-5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                  <dt className="text-[17px] font-medium tracking-tight text-background">{m.name}</dt>
                  <dd className="text-pretty text-[14.5px] leading-relaxed text-background/60">{m.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Quiet, heading-free strip of related industry links placed before the final CTA. */
export function RelatedIndustries({ links }: { links: { label: string; href: string; body: string }[] }) {
  return (
    <nav aria-label="Related industries" className="surface-white border-t border-background/10">
      <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-start md:gap-12 md:py-14">
        <div className="shrink-0 md:w-56 md:pt-1">
          <TechLabel>Related industries</TechLabel>
        </div>
        <ul className="grid flex-1 grid-cols-1 gap-px overflow-hidden border-y border-background/12 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.href} className="flex">
              <Link href={link.href} className="group/rel flex w-full flex-col gap-1.5 py-5 pr-6 transition-colors">
                <span className="flex items-center gap-2 text-[17px] font-medium tracking-tight text-background">
                  {link.label}
                  <ArrowRight aria-hidden="true" className="size-4 text-background/40 transition-transform duration-200 group-hover/rel:translate-x-1 group-hover/rel:text-background" />
                </span>
                <span className="text-pretty text-[14.5px] leading-relaxed text-background/60">{link.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

/** A descriptive contextual capability link used inside editorial copy. */
export function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group/il inline-flex w-fit items-center gap-2 font-medium text-background underline decoration-background/25 underline-offset-4 transition-colors hover:decoration-background"
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover/il:translate-x-1" />
    </Link>
  )
}
