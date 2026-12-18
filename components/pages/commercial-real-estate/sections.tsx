import Image from 'next/image'
import { CheckList, IndustryHero, Panel, Section, SectionIntro, TagList } from '@/components/industry/kit'
import { RelationshipMap, type Relationship } from './relationship-map'

export function CreHero() {
  return (
    <IndustryHero
      breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Commercial Real Estate' }]}
      eyebrow="Commercial Real Estate"
      title="Modern Distribution for Commercial Real Estate"
      body="We help commercial real estate firms build market authority, expand into new territories and develop the owner, investor and occupier relationships behind future transactions."
      secondary={{ label: 'Explore How It Works', href: '#cre-distribution' }}
      rotating={
        <p className="max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
          We build and operate the distribution infrastructure that keeps your expertise visible across the asset classes,
          markets and relationships you want to develop.
        </p>
      }
      visual={
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-paper">
          <Image
            src="/images/industry-commercial-real-estate.png"
            alt="A modern office building beside an industrial warehouse in a commercial district at early morning"
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      }
      principles={[
        { title: 'Market authority', body: 'Become the recognized source of expertise in the asset classes and markets you cover.' },
        { title: 'Relationship access', body: 'Reach owners, investors and occupiers before they decide who to call.' },
        { title: 'Future transactions', body: 'Turn market familiarity into listings, assignments and acquisition conversations.' },
      ]}
    />
  )
}

const DRIVERS = [
  'Long-term relationships',
  'Market familiarity',
  'Property owner relationships',
  'Investor networks',
  'Lease expirations',
  'Asset repositioning',
  'Expansion plans',
  'Acquisition interests',
  'Disposition decisions',
  'Local market expertise',
]

export function CreProblem() {
  return (
    <Section tone="paper" labelledBy="cre-problem-heading">
      <SectionIntro id="cre-problem-heading" eyebrow="The Commercial Problem" title="The next transaction often begins long before a property comes to market." layout="split">
        <p>
          By the time an asset is listed, the owner has usually chosen who to call. That choice is shaped by years of
          familiarity: who understood the market, who stayed in touch and who was visibly active in the asset class.
        </p>
        <p>
          Lease expirations, repositioning plans, expansion needs and disposition decisions create the opportunity. The
          relationships built before those moments decide who wins it.
        </p>
      </SectionIntro>
      <TagList items={DRIVERS} />
    </Section>
  )
}

const OPPORTUNITIES = [
  'Investment sales',
  'Leasing assignments',
  'Acquisition opportunities',
  'Disposition opportunities',
  'Tenant representation',
  'Landlord representation',
]

const RELATIONSHIPS: Relationship[] = [
  {
    name: 'Property owners',
    body: 'Owners weighing a hold, refinance or sale tend to talk first with the brokers they already know in their market and asset class.',
    opportunities: ['Investment sales', 'Disposition opportunities', 'Landlord representation', 'Leasing assignments'],
  },
  {
    name: 'Investors',
    body: 'Private and institutional capital looking for product rewards brokers who bring relevant, early market intelligence.',
    opportunities: ['Acquisition opportunities', 'Investment sales', 'Disposition opportunities'],
  },
  {
    name: 'Occupiers',
    body: 'Companies approaching a lease event or planning expansion need a credible advisor well before the expiration date.',
    opportunities: ['Tenant representation', 'Leasing assignments', 'Acquisition opportunities'],
  },
  {
    name: 'Developers',
    body: 'Developers need land, capital partners, pre-leasing and eventual exits, each of which can open an assignment.',
    opportunities: ['Acquisition opportunities', 'Leasing assignments', 'Disposition opportunities', 'Landlord representation'],
  },
  {
    name: 'Professional advisors',
    body: 'Attorneys, CPAs, lenders and wealth advisors often see ownership changes, estate events and refinancing needs first.',
    opportunities: ['Investment sales', 'Disposition opportunities', 'Tenant representation'],
  },
  {
    name: 'Broker relationships',
    body: 'Brokers in other markets or specialties can refer and co-broker business outside their own coverage.',
    opportunities: ['Investment sales', 'Tenant representation', 'Acquisition opportunities'],
  },
]

export function CreRelationshipMap() {
  return (
    <Section labelledBy="cre-map-heading">
      <SectionIntro id="cre-map-heading" eyebrow="Relationship & Opportunity Map" title="Every relationship type leads to a different kind of assignment." layout="split">
        <p>Select a relationship to see the transactions it most often leads to, and why it is worth developing.</p>
      </SectionIntro>
      <RelationshipMap relationships={RELATIONSHIPS} opportunities={OPPORTUNITIES} />
      <details className="group rounded-xl border border-line bg-paper p-6">
        <summary className="cursor-pointer text-[15.5px] font-medium text-ink">View the full relationship map as a list</summary>
        <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
          {RELATIONSHIPS.map((r) => (
            <div key={r.name} className="flex flex-col gap-1 border-t border-line pt-4">
              <dt className="text-[16px] font-medium text-ink">{r.name}</dt>
              <dd className="text-[15px] leading-relaxed text-muted-foreground">{r.opportunities.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </details>
    </Section>
  )
}

const ASSETS = ['Industrial', 'Multifamily', 'Office', 'Retail', 'Hospitality', 'Medical office', 'Mixed-use', 'Land', 'Specialty assets']

export function CrePriorityMarkets() {
  return (
    <Section tone="cream" labelledBy="cre-markets-heading">
      <SectionIntro id="cre-markets-heading" eyebrow="Priority Markets" title="Distribution built around the asset classes and geographies you cover." layout="split">
        <p>
          We don&apos;t run one generic real estate campaign. Each program is scoped to a specific asset class, a specific
          set of markets, or both, so your visibility and outreach reflect where you actually want to win business.
        </p>
      </SectionIntro>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel label="Asset classes">
          <TagList items={ASSETS} />
        </Panel>
        <Panel label="Geographic markets">
          <p className="text-pretty text-[16px] leading-relaxed text-muted-foreground">
            Start with a single metro or submarket, then add adjacent territories. Each market gets its own content,
            owner and investor research, and campaign targeting, so entering a new region builds on what already works.
          </p>
        </Panel>
      </div>
    </Section>
  )
}

export function CreOrganic() {
  return (
    <Section id="cre-distribution" labelledBy="cre-organic-heading">
      <SectionIntro id="cre-organic-heading" eyebrow="Organic Distribution" title="Become a recognized source of expertise in your market." layout="split">
        <p>
          Owners, investors and occupiers increasingly research brokers through AI assistants and search before reaching
          out. Credible, specific educational content is what those systems can find and cite.
        </p>
      </SectionIntro>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Panel label="What we build" className="lg:col-span-7">
          <CheckList
            columns={2}
            items={[
              'AI search visibility',
              'Answer engine optimization (AEO)',
              'Generative engine optimization (GEO)',
              'Commercial real estate SEO',
              'Local market reports',
              'Asset-class insights',
              'Educational videos',
              'Geographic market pages',
              'Property owner educational resources',
              'Investment sales expertise',
              'Local and regional authority',
            ]}
          />
        </Panel>
        <Panel label="Example search" className="bg-paper lg:col-span-5">
          <p className="text-pretty text-xl font-medium leading-snug text-ink">
            &ldquo;Which commercial real estate brokers specialize in industrial properties in Dallas?&rdquo;
          </p>
          <p className="text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
            Questions like this get answered from sources that show clear, consistent expertise: a Dallas industrial
            market page, recurring submarket reports, owner guides to industrial dispositions and video commentary on
            leasing trends. We build and maintain that body of work so your firm is a credible candidate for the answer.
          </p>
          <p className="text-[13.5px] leading-relaxed text-muted-foreground">
            No one can guarantee placement in AI answers. We focus on the content and signals that make inclusion more
            likely.
          </p>
        </Panel>
      </div>
    </Section>
  )
}

export function CreDirectAndPaid() {
  return (
    <Section tone="green" labelledBy="cre-direct-heading">
      <SectionIntro id="cre-direct-heading" eyebrow="Direct & Paid Distribution" title="Develop relationships before the next transaction." dark layout="split">
        <p>
          Direct distribution builds the relationships. Paid distribution keeps your expertise in front of the right
          owners and investors in the markets you are developing.
        </p>
      </SectionIntro>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Panel label="Direct distribution" dark>
          <CheckList
            dark
            items={[
              'Property owner intelligence',
              'Priority account mapping',
              'Investor relationship development',
              'Occupier research',
              'Relevant market signals',
              'Personalized outreach',
              'Strategic introductions',
              'Educational follow-up',
              'Relationship nurturing',
            ]}
          />
        </Panel>
        <Panel label="Paid distribution" dark>
          <p className="text-pretty text-[16px] leading-relaxed text-background/75">
            Paid media supports the relationships you are developing. It reaches defined owner and investor audiences in
            specific markets and captures active interest, such as owners researching what their property is worth.
          </p>
          <CheckList
            dark
            items={[
              'Google Ads',
              'YouTube Ads',
              'Meta Ads where appropriate',
              'Market-specific educational campaigns',
              'Property owner campaigns',
              'Commercial valuation inquiries',
              'Asset-class awareness campaigns',
            ]}
          />
        </Panel>
      </div>
    </Section>
  )
}

export function CreMeasurement() {
  return (
    <Section tone="paper" labelledBy="cre-measure-heading">
      <SectionIntro id="cre-measure-heading" eyebrow="Commercial Measurement" title="We measure what leads to assignments, not just traffic." layout="split">
        <p>
          Reporting follows the path from visibility to conversations to transactions. We report pipeline value and closed
          transactions only where your data and attribution support it.
        </p>
      </SectionIntro>
      <CheckList
        columns={3}
        items={[
          'Market visibility',
          'Qualified owner conversations',
          'Investor relationships',
          'Valuation inquiries',
          'Potential listing opportunities',
          'Leasing opportunities',
          'Qualified assignments',
          'Pipeline value where available',
          'Closed transactions where attribution is supported',
        ]}
      />
    </Section>
  )
}
