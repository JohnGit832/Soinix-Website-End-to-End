import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CAPABILITIES, INDUSTRIES, SITE } from '@/lib/site'
import { HeroIntelligence } from '@/components/intel/hero-intelligence'
import { ZeroFootprintArchitecture } from '@/components/intel/zero-footprint-architecture'
import { IntelButton, IntelEyebrow, TechLabel } from '@/components/intel/primitives'
import { PathGlyph } from '@/components/distribution/diagrams'
import { DistSection, SectionLabel } from '@/components/distribution/kit'

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="surface-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-brand [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className="container-site relative flex flex-col gap-16 pb-16 pt-16 md:pt-24 lg:gap-20 lg:pb-20 lg:pt-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <IntelEyebrow>Modern Distribution Infrastructure</IntelEyebrow>
            <h1 id="hero-heading" className="text-display-xl text-balance font-medium text-background">
              Build Presence. Create Demand. Reach the Markets That Matter.
            </h1>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="flex flex-col gap-4 text-pretty">
              <p className="text-lede text-background/75">
                We build and operate modern distribution for financial services and B2B firms across paid, direct
                and organic channels.
              </p>
              <p className="text-[16px] leading-relaxed text-background/60">
                From Meta, YouTube and Google Ads to account-led direct outreach, AEO and SEO, we help firms reach
                the right market, create meaningful conversations and build durable pipeline.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <IntelButton href={SITE.bookHref}>{SITE.bookLabel}</IntelButton>
              <IntelButton href="#distribution" variant="ghost">
                Explore Our Capabilities
              </IntelButton>
            </div>
          </div>
        </div>

        <nav aria-label="Distribution capabilities">
          <ol className="grid grid-cols-1 border-y border-background/15 sm:grid-cols-4">
            {CAPABILITIES.map((cap, i) => (
              <li key={cap.slug} className={cn(i > 0 && 'border-t border-background/15 sm:border-l sm:border-t-0')}>
                <Link
                  href={cap.href}
                  className="group/rail flex items-center justify-between gap-3 py-4 transition-colors hover:bg-background/[0.04] sm:flex-col sm:items-start sm:gap-6 sm:px-4 sm:py-5 sm:first:pl-0"
                >
                  <span className="font-mono text-[11px] tabular-nums text-background/45">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-background">
                    {cap.title}
                    <ArrowRight aria-hidden="true" className="size-3 text-background/40 transition-transform group-hover/rail:translate-x-0.5 group-hover/rail:text-background" />
                  </span>
                </Link>
              </li>
            ))}
            <li className="flex items-center justify-between gap-3 border-t border-background/15 py-4 sm:flex-col sm:items-start sm:gap-6 sm:border-l sm:border-t-0 sm:px-4 sm:py-5">
              <span className="font-mono text-[11px] tabular-nums text-background/45">04</span>
              <span className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.14em] text-background">
                <span aria-hidden="true" className="size-1.5 bg-signal ring-1 ring-background/30" />
                Qualified Conversation
              </span>
            </li>
          </ol>
        </nav>
      </div>
    </section>
  )
}

/** Signature section: one diagrammatic panel, three different logics. */
export function DistributionPaths() {
  return (
    <section id="distribution" aria-labelledby="distribution-heading" className="surface-white relative scroll-mt-20 py-20 md:py-28">
      <div className="container-site flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <SectionLabel>Three Paths Into the Market</SectionLabel>
            <h2 id="distribution-heading" className="text-display text-balance font-medium text-background">
              Distribution is how you reach the market.
            </h2>
          </div>
          <div className="flex flex-col gap-4 text-pretty text-[16.5px] leading-relaxed text-background/65 lg:col-span-6 lg:pt-10">
            <p>
              Every firm has a different path to growth. Some need broader market presence. Some need direct access to
              specific relationships. Some need to become easier to discover when prospects search.
            </p>
            <p>We build the distribution mix your market actually requires.</p>
          </div>
        </div>

        <ul className="surface-teal on-dark grid grid-cols-1 overflow-hidden rounded-[4px] lg:grid-cols-3">
          {CAPABILITIES.map((cap, i) => (
            <li key={cap.slug} className={cn('flex', i > 0 && 'border-t border-background/12 lg:border-l lg:border-t-0')}>
              <Link href={cap.href} className="group/path flex w-full flex-col gap-8 p-6 transition-colors hover:bg-background/[0.04] lg:p-8">
                <div className="flex items-center justify-between">
                  <TechLabel tone="bright">{`0${i + 1} · ${cap.title}`}</TechLabel>
                  <ArrowRight aria-hidden="true" className="size-4 text-background/40 transition-transform duration-200 group-hover/path:translate-x-1 group-hover/path:text-signal" />
                </div>
                <PathGlyph kind={cap.slug} className="mx-auto max-w-[280px] transition-transform duration-500 ease-[var(--ease-system)] group-hover/path:scale-[1.03]" />
                <div className="flex flex-col gap-3">
                  <p className="text-[26px] font-medium leading-tight tracking-tight text-background">{cap.role}</p>
                  <p className="text-pretty text-[15.5px] leading-relaxed text-background/65">{cap.line}</p>
                </div>
                <ul className="mt-auto flex flex-col border-t border-background/12">
                  {cap.mechanisms.map((m) => (
                    <li key={m} className="flex items-center gap-3 border-b border-background/10 py-2.5 font-mono text-[11.5px] uppercase tracking-[0.12em] text-background/80">
                      <span aria-hidden="true" className="size-1 bg-signal" />
                      {m}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const MIX_INPUTS = [
  'Market size',
  'Deal value',
  'Sales cycle length',
  'Buyer awareness',
  'Existing search demand',
  'Brand familiarity',
  'Buyer concentration',
  'Account specificity',
  'Relationship complexity',
  'Compliance requirements',
  'Internal sales capacity',
  'Timeline to pipeline',
]

export function DistributionMix() {
  return (
    <section id="distribution-mix" aria-labelledby="mix-heading" className="surface-teal on-dark relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <div className="container-site relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-10 lg:col-span-6">
          <div className="flex flex-col gap-6">
            <SectionLabel>The Distribution Mix</SectionLabel>
            <h2 id="mix-heading" className="text-display text-balance font-medium text-background">
              Different markets require different paths in.
            </h2>
            <p className="max-w-xl text-pretty text-[16.5px] leading-relaxed text-background/65">
              There is no universal channel formula. A firm may need one path, two paths or all three working
              together. We recommend the mix based on how your buyers actually move.
            </p>
          </div>
          <ul className="flex flex-col border-t border-background/15">
            {CAPABILITIES.map((cap) => (
              <li key={cap.slug} className="flex items-baseline justify-between gap-6 border-b border-background/15 py-5">
                <span className="text-[26px] font-medium tracking-tight text-background md:text-[30px]">{cap.role}</span>
                <TechLabel>{cap.mechanisms[0]}</TechLabel>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5 lg:col-span-5 lg:col-start-8 lg:pt-12">
          <TechLabel tone="bright">What we weigh before recommending a mix</TechLabel>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-background/12 bg-background/12">
            {MIX_INPUTS.map((input, i) => (
              <li key={input} className="flex min-h-16 flex-col justify-between gap-2 bg-ink p-4">
                <span className="font-mono text-[10.5px] tabular-nums text-background/40">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[14.5px] leading-snug text-background/85">{input}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function WhoWeServe() {
  return (
    <section id="industries" aria-labelledby="serve-heading" className="surface-cream relative scroll-mt-20 py-20 md:py-28">
      <div className="container-site flex flex-col gap-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <SectionLabel>Who We Serve</SectionLabel>
            <h2 id="serve-heading" className="text-display text-balance font-medium text-background">
              Financial services first. B2B by design.
            </h2>
          </div>
          <p className="text-pretty text-[16.5px] leading-relaxed text-background/65 lg:col-span-6 lg:pt-10">
            Financial services is our deepest specialization, where trust, compliance and relationship value shape
            every channel decision. B2B extends the same discipline to companies with complex, relationship-led sales.
          </p>
        </div>
        <ul className="grid grid-cols-1 border-t border-background/15 md:grid-cols-2">
          {INDUSTRIES.map((industry, i) => (
            <li key={industry.href} className="border-b border-background/15 md:[&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-background/15">
              <Link href={industry.href} className="group/ind flex h-full flex-col gap-4 py-8 transition-colors hover:bg-background/[0.04] md:px-8 md:[li:nth-child(odd)>&]:pl-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] tabular-nums text-background/50">{String(i + 1).padStart(2, '0')}</span>
                  <ArrowRight aria-hidden="true" className="size-4 text-background/40 transition-transform group-hover/ind:translate-x-1 group-hover/ind:text-background" />
                </div>
                <h3 className="text-[28px] font-medium tracking-tight text-background">{industry.title}</h3>
                <p className="max-w-md text-pretty text-[15.5px] leading-relaxed text-background/65">{industry.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const APPROACH_STEPS = [
  { title: 'Understand the market', body: 'Who the firm serves, how buyers decide and where the strongest opportunity sits.' },
  { title: 'Define the opportunity', body: 'The segments, accounts and questions that are worth building distribution around.' },
  { title: 'Choose the distribution mix', body: 'Paid, direct, organic, or the specific combination the market requires.' },
  { title: 'Build the infrastructure', body: 'Campaigns, data, conversion paths, content and the systems that connect them.' },
  { title: 'Operate and optimize', body: 'We run the distribution, measure what creates conversations and refine continuously.' },
  { title: 'Qualify and hand off', body: 'Interest is engaged, qualified and passed to your team with full context.' },
]

export function HowWeWork() {
  return (
    <section id="how-we-work" aria-labelledby="work-heading" className="surface-white relative scroll-mt-20 py-20 md:py-28">
      <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionLabel>How We Work</SectionLabel>
          <h2 id="work-heading" className="text-display text-balance font-medium text-background">
            Market first. Channel second.
          </h2>
          <p className="max-w-md text-pretty text-[16.5px] leading-relaxed text-background/65">
            Most agencies start with the channel they sell. We start with the market, then build only the distribution
            it actually needs.
          </p>
        </div>
        <ol className="relative flex flex-col lg:col-span-7">
          <span aria-hidden="true" className="absolute bottom-4 left-[11px] top-4 w-px bg-background/15" />
          {APPROACH_STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-6 pb-10 last:pb-0">
              <span className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border border-background/30 bg-ink font-mono text-[10px] tabular-nums text-background">
                {i + 1}
              </span>
              <div className="flex flex-col gap-2 pt-0.5">
                <h3 className="text-[21px] font-medium tracking-tight text-background">{step.title}</h3>
                <p className="max-w-lg text-pretty text-[15.5px] leading-relaxed text-background/65">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function EngagementLayer() {
  return (
    <DistSection
      id="engagement"
      eyebrow="Engagement & Qualification"
      title="Interest only matters when it becomes a conversation."
      message="Paid, direct and organic interest all lead to the same place: a qualified conversation with your team."
      tone="deep"
      scope={['Fast Response', 'Structured Follow-Up', 'Qualification', 'Appointment Setting', 'Context-Rich Handoff']}
      scopeLabel="Engagement Layer"
      visual={<ZeroFootprintArchitecture />}
    >
      <p>
        We manage early-stage engagement outside your team&apos;s day-to-day workflow: response tracking, follow-up,
        qualification and context capture. An opportunity reaches your people only when human expertise is required.
      </p>
    </DistSection>
  )
}

/** "See Capital Before It Moves": the market intelligence layer behind direct distribution. */
export function CapitalSignalIntelligence({
  eyebrow = 'Market Intelligence',
  title = 'See Capital Before It Moves.',
  body = 'Signals do not replace strategy. They inform timing. We track capital events, executive transitions, business-owner liquidity and concentrated equity across your target geographies, then use that intelligence to decide who to contact, when and with what message.',
  id = 'market-intelligence',
}: {
  eyebrow?: string
  title?: string
  body?: string
  id?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="surface-deep on-dark relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <div className="container-site relative flex flex-col gap-12 lg:gap-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <IntelEyebrow>{eyebrow}</IntelEyebrow>
            <h2 id={`${id}-heading`} className="text-display text-balance font-medium text-background">
              {title}
            </h2>
          </div>
          <p className="text-pretty text-[16.5px] leading-relaxed text-background/65 lg:col-span-6 lg:pt-10">{body}</p>
        </div>
        <div className="surface-teal on-dark rounded-[4px] border border-background/12 shadow-[0_40px_80px_-48px_rgb(0_0_0_/_0.6)]">
          <HeroIntelligence />
        </div>
      </div>
    </section>
  )
}
