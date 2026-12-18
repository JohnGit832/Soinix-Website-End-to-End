import type { Metadata } from 'next'
import { LatestIntelligence } from '@/components/blog/latest-intelligence'
import { DistCta, DistFaq, DistHero, DistSection, JsonLd, breadcrumbSchema, industryServiceSchema } from '@/components/distribution/kit'
import { CapacityOutcomes, DistributionApplication, EditorialIndex, InlineLink, RelatedIndustries } from '@/components/industry/modern'
import { RelationshipMap } from '@/components/industry/relationship-map'
import { QuestionExplorer } from '@/components/industry/question-explorer'

const TITLE = 'Commercial Real Estate Marketing & Distribution | Soinix'
const DESCRIPTION =
  'We help commercial real estate firms build authority and reach owners, investors and occupiers through AI search, direct outreach and paid campaigns.'
const HREF = '/commercial-real-estate'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: HREF },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: HREF },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'Industries' }, { label: 'Commercial Real Estate' }]

const FAQ = [
  {
    q: 'How can commercial real estate firms improve AI search visibility?',
    a: 'Publish specific, consistent expertise that AI systems can find and cite: market pages for each metro and submarket, recurring asset-class reports, owner education and clear broker profiles. Visibility improves when content answers the exact questions owners and investors ask. No one can guarantee placement in AI answers.',
  },
  {
    q: 'Can you help us enter a new geographic market?',
    a: 'Yes. We build market pages and local reports, map the owners and investors in the new territory and run targeted outreach and campaigns there, so your firm becomes familiar before you need the business.',
  },
  {
    q: 'How do you research relevant property owners?',
    a: 'We combine ownership and property data with signals such as hold period, lease expirations, recent financing and repositioning activity, then prioritize owners by fit with your asset class and market. You review the target list before any outreach.',
  },
  {
    q: 'Can distribution focus on a specific asset class?',
    a: 'Yes. Most programs start with one asset class, such as industrial, multifamily or medical office, so content, research and campaigns reinforce the same specialization.',
  },
  {
    q: 'Can you support investment sales teams?',
    a: 'Yes. Investment sales programs focus on owner and investor relationships, disposition planning and valuation conversations, measured by owner conversations and potential assignments.',
  },
  {
    q: 'Can you support leasing teams?',
    a: 'Yes. Leasing programs focus on occupiers approaching expirations or expansion, and on landlords seeking representation, with their own targeting and measurement.',
  },
]

const OPPORTUNITIES = [
  'Investment sales',
  'Leasing assignments',
  'Acquisition opportunities',
  'Disposition opportunities',
  'Tenant representation',
  'Landlord representation',
]

const RELATIONSHIPS = [
  {
    name: 'Property owners',
    body: 'Owners often think about a disposition, refinancing or re-leasing long before they act. The broker whose market knowledge they already know is the first call when valuation becomes a real question.',
    opportunities: ['Investment sales', 'Leasing assignments', 'Disposition opportunities', 'Landlord representation'],
  },
  {
    name: 'Investors',
    body: 'Private and institutional investors entering or growing in a market look for local expertise in their asset class and early market intelligence.',
    opportunities: ['Acquisition opportunities', 'Investment sales', 'Disposition opportunities'],
  },
  {
    name: 'Occupiers',
    body: 'Companies planning an expansion, relocation or lease expiration research locations and costs first. Firms that help them understand the market are well placed when representation is needed.',
    opportunities: ['Tenant representation', 'Leasing assignments'],
  },
  {
    name: 'Developers',
    body: 'Developers rely on local relationships to assess markets and sites. Being part of those early discussions positions a firm for leasing, sales and capital opportunities on the project.',
    opportunities: ['Leasing assignments', 'Landlord representation', 'Investment sales'],
  },
  {
    name: 'Professional advisors',
    body: 'Attorneys, accountants, lenders and wealth advisors often know about an ownership change, an estate event or a financing need before it reaches the market.',
    opportunities: ['Disposition opportunities', 'Acquisition opportunities', 'Tenant representation'],
  },
  {
    name: 'Broker relationships',
    body: 'Cooperating brokers in other markets and specialties refer business when they know which asset classes and territories your team covers.',
    opportunities: ['Investment sales', 'Tenant representation', 'Acquisition opportunities'],
  },
]

const QUESTIONS = [
  { id: 'industrial', tab: 'Industrial owner', question: 'Which brokers specialize in industrial properties in Dallas?' },
  { id: 'multifamily', tab: 'Multifamily owner', question: 'Who advises multifamily owners considering a sale in Atlanta?' },
  { id: 'occupier', tab: 'Occupier', question: 'Which commercial real estate firms handle tenant representation in Chicago?' },
]

const SIGNALS = [
  { name: 'Market-specific resources', body: 'Pages and reports for the exact metro, submarket and asset class in the question.' },
  { name: 'Asset-class education', body: 'Clear explanations of pricing, leasing and disposition considerations for that property type.' },
  { name: 'Visible broker expertise', body: 'Profiles, track record descriptions and educational videos that show who knows the market.' },
  { name: 'Credible third-party references', body: 'Coverage in industry publications, associations and directories that confirm the specialization.' },
]

export default function CommercialRealEstatePage() {
  return (
    <main>
      <JsonLd
        data={[
          industryServiceSchema({ name: 'Commercial Real Estate Distribution', description: DESCRIPTION, href: HREF, audience: 'Commercial Real Estate Firms and Brokerages' }),
          breadcrumbSchema(CRUMBS.map((c) => (c.label === 'Commercial Real Estate' ? { ...c, href: HREF } : c))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Commercial Real Estate"
        title="Modern Distribution for Commercial Real Estate"
        line="Build market authority and develop the relationships behind future transactions."
        secondary={{ label: 'Explore the relationship journey', href: '#relationship-journey' }}
      >
        <p>
          An owner considering a disposition, an investor entering a new market and an occupier planning an expansion
          may begin researching their options months before a formal transaction.
        </p>
        <p>
          We help commercial real estate firms establish visibility and develop relationships across the markets and
          asset classes they want to grow in.
        </p>
      </DistHero>

      <DistSection
        id="opportunity"
        number="02"
        eyebrow="The market opportunity"
        title="The next transaction can begin long before a property comes to market."
        message="Deal flow follows familiarity. The firms owners and investors already know get the first conversation."
        tone="white"
        scope={['Market familiarity', 'Owner relationships', 'Investor networks', 'Local expertise', 'Lease expirations', 'Acquisition interests', 'Disposition planning', 'Geographic expansion']}
        scopeLabel="What shapes future assignments"
      >
        <p>
          By the time a listing, lease or acquisition is formal, the owner or investor has usually decided who they trust.
          That decision is shaped by market knowledge they encountered, relationships already in place and expertise
          they could verify.
        </p>
      </DistSection>

      <DistSection
        id="relationship-journey"
        number="03"
        eyebrow="Relationship map"
        title="Every relationship type leads to a different kind of assignment."
        message="Owners, investors, occupiers, developers and advisors each open different doors. Distribution develops all of them deliberately."
        tone="teal"
        visual={<RelationshipMap label="Market relationship and opportunity map" relationships={RELATIONSHIPS} opportunities={OPPORTUNITIES} />}
      >
        <p>Select a relationship to see the kinds of assignments it most often leads to and why it is worth developing early.</p>
      </DistSection>

      <DistSection
        id="market-authority"
        number="04"
        eyebrow="Organic market authority"
        title="Become a recognized source of expertise in the markets you serve."
        message="Owners and investors ask AI assistants and search engines who knows their market."
        tone="white"
        visual={<QuestionExplorer label="Market research" scenarios={QUESTIONS} signals={SIGNALS} />}
        scope={['Market reports', 'Asset-class education', 'Geographic authority', 'Educational videos', 'Commercial real estate SEO', 'AEO and GEO', 'Third-party references', 'Market-specific resources']}
        scopeLabel="What builds market authority"
      >
        <p>We help firms publish the market knowledge their brokers already have, in a form search engines and AI systems can find and evaluate.</p>
        <InlineLink href="/organic-distribution">Explore AI search visibility and Organic Distribution</InlineLink>
      </DistSection>

      <EditorialIndex
        id="asset-classes"
        number="05"
        tone="cream"
        eyebrow="Markets and asset classes"
        title="Specialization by asset class and geography."
        intro={<p>Distribution works best when it reinforces one clear specialization at a time. We build around the asset classes and markets you want to be known for.</p>}
        rows={[
          { name: 'Industrial', body: 'Owner and investor relationships across logistics, warehouse and flex properties.' },
          { name: 'Multifamily', body: 'Disposition planning and investor education for owners across property sizes.' },
          { name: 'Office', body: 'Occupier and landlord relationships through repositioning and changing demand.' },
          { name: 'Retail', body: 'Landlord, tenant and investor relationships across centers and single-tenant assets.' },
          { name: 'Hospitality', body: 'Owner and investor relationships around performance, capital and repositioning.' },
          { name: 'Medical office', body: 'Healthcare occupier and investor relationships in a specialized asset class.' },
          { name: 'Mixed-use', body: 'Developer, investor and leasing relationships across combined uses.' },
          { name: 'Land', body: 'Developer and owner relationships around site selection and entitlements.' },
        ]}
      />

      <DistributionApplication
        number="06"
        tone="white"
        title="Organic, Direct and Paid, applied to commercial real estate."
        intro={<p>A firm may begin with one capability or combine all three, depending on its markets, asset classes and team capacity.</p>}
        organic={{
          body: 'Build credibility and discoverability around market expertise through market reports, asset-class education, educational video, SEO, AEO and GEO.',
          items: ['AEO', 'GEO', 'CRE SEO', 'Market reports', 'Video'],
          link: 'Explore AI search visibility and Organic Distribution',
        }}
        direct={{
          body: 'Develop relationships with relevant owners, investors, occupiers and decision-makers using ownership research, commercial signals and personalized outreach.',
          items: ['Ownership research', 'Commercial signals', 'Personalized email', 'LinkedIn', 'Follow-up'],
          link: 'See how we develop access to owners and investors',
        }}
        paid={{
          body: 'Accelerate visibility around specific markets, educational resources and commercial inquiries, such as valuation requests, through Meta, Google and YouTube.',
          items: ['Meta Ads', 'Google Ads', 'YouTube Ads', 'Valuation inquiries', 'Retargeting'],
          link: 'Explore educational advertising and Paid Distribution',
        }}
        engagement="We follow up every inquiry and reply, qualify the opportunity and book conversations with the right broker, with context on the property, market and timing."
      />

      <CapacityOutcomes
        id="outcomes"
        number="07"
        tone="teal"
        eyebrow="Commercial outcomes"
        title="Measure relationships and assignments, not impressions."
        support={['Ownership and market research', 'Content preparation', 'Distribution', 'Initial engagement', 'Qualification', 'Follow-up']}
        measures={[
          { name: 'Qualified owner conversations', body: 'Owners in active discussion about their property.' },
          { name: 'Investor relationships', body: 'Investors engaged around your markets and asset classes.' },
          { name: 'Valuation inquiries', body: 'Requests for an opinion of value or market guidance.' },
          { name: 'Potential listing assignments', body: 'Dispositions in discussion with your brokers.' },
          { name: 'Acquisition opportunities', body: 'Investor mandates and buy-side conversations.' },
          { name: 'Leasing opportunities', body: 'Occupier and landlord representation in discussion.' },
          { name: 'Pipeline value', body: 'Estimated value of qualified opportunities.' },
          { name: 'Attributable transactions', body: 'Closed transactions, reported where your data supports attribution.' },
        ]}
      >
        <p>We report on the conversations and opportunities that lead to transactions, alongside visibility in the markets you target.</p>
      </CapacityOutcomes>

      <LatestIntelligence industry="commercial-real-estate" title="Commercial real estate intelligence" />

      <DistFaq title="Commercial real estate distribution, answered." items={FAQ} />

      <RelatedIndustries
        links={[
          { label: 'B2B', href: '/b2b', body: 'Distribution for relationship-driven B2B markets.' },
          { label: 'Commercial Insurance', href: '/insurance-agencies', body: 'Commercial accounts, including real estate risks.' },
        ]}
      />

      <DistCta
        title="Which market do you want to become known in next?"
        body="Tell us about your asset classes, target markets and owner and investor relationships. We'll recommend the distribution worth building first."
      />
    </main>
  )
}
