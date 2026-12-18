import type { Metadata } from 'next'
import { LatestIntelligence } from '@/components/blog/latest-intelligence'
import { DistCta, DistFaq, DistHero, DistSection, JsonLd, breadcrumbSchema, industryServiceSchema } from '@/components/distribution/kit'
import { CapacityOutcomes, DistributionApplication, EditorialIndex, InlineLink, RelatedIndustries } from '@/components/industry/modern'
import { JourneyExplorer } from '@/components/industry/journey-explorer'
import { QuestionExplorer } from '@/components/industry/question-explorer'

const TITLE = 'Commercial Insurance Agency Growth & Distribution | Soinix'
const DESCRIPTION =
  'We help independent insurance agencies win new commercial accounts and referral partners through paid, direct and organic channels that build pipeline.'
const HREF = '/insurance-agencies'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: HREF },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: HREF },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'Industries' }, { label: 'Commercial Insurance' }]

const FAQ = [
  {
    q: 'Can distribution focus on our industry specializations?',
    a: 'Yes. We build content, account research and campaigns around the industries your agency already writes well, such as construction, manufacturing or transportation, so every channel reinforces the same specialization.',
  },
  {
    q: 'How do you account for carrier appetite?',
    a: 'We define target accounts with you using your carrier appetite, class codes, revenue ranges and geography, so the opportunities we create are ones your producers can place.',
  },
  {
    q: 'How can an insurance agency become visible in AI search?',
    a: 'Publish clear, industry-specific risk education, keep agency and producer information consistent across the web and earn references from industry associations and publications. This improves the likelihood of being referenced. No one can guarantee inclusion in AI answers.',
  },
  {
    q: 'Can you help with renewal opportunities?',
    a: 'Yes. Direct distribution can time outreach to renewal windows, and existing relationship programs follow up previous quotes and identify cross-sell opportunities within the current book.',
  },
  {
    q: 'How does this protect producer capacity?',
    a: 'We handle research, content, distribution, initial engagement, follow-up and qualification. Producers take the conversation when an account is ready for coverage advice and a quote.',
  },
  {
    q: 'Do you work with our agency management system?',
    a: 'Yes. We work alongside systems such as Applied Epic, AMS360 or HawkSoft and your CRM, so opportunities, activity and handoffs are recorded where your team already works.',
  },
]

const MODEL = [
  {
    id: 'new',
    index: '01',
    tab: 'New Demand',
    steps: [
      { label: 'Target industry' },
      { label: 'Commercial account' },
      { label: 'Decision-maker' },
      { label: 'Relevant need' },
      { label: 'Qualified producer conversation' },
      { label: 'Potential new business' },
    ],
    explanation:
      'New demand starts with the industries that fit your appetite. We identify the accounts and decision-makers inside them, connect a relevant need to your expertise and create a qualified conversation for a producer.',
  },
  {
    id: 'existing',
    index: '02',
    tab: 'Existing Relationships',
    steps: [
      { label: 'Previous quote or existing account' },
      { label: 'Opportunity identified' },
      { label: 'Relevant educational touchpoint' },
      { label: 'Follow-up' },
      { label: 'Producer conversation' },
      { label: 'Potential book expansion' },
    ],
    explanation:
      'Your book and quote history already contain opportunity: accounts that were not bound, coverage gaps and lines you do not yet write. Education and consistent follow-up turn them into producer conversations.',
  },
]

const QUESTIONS = [
  { id: 'manufacturing', tab: 'Manufacturing', question: 'Which insurance agencies specialize in manufacturing companies?' },
  { id: 'construction', tab: 'Construction', question: 'Who provides commercial insurance for construction contractors in Texas?' },
  { id: 'transport', tab: 'Transportation', question: 'Which brokers understand transportation and logistics risks?' },
]

const SIGNALS = [
  { name: 'Industry-specific resources', body: 'Pages and guides that explain the risks and coverage considerations of that industry.' },
  { name: 'Risk education', body: 'Articles and videos that answer the questions owners and CFOs ask before a renewal.' },
  { name: 'Local and regional authority', body: 'Clear service areas and producer profiles for the geography in the question.' },
  { name: 'Credible references', body: 'Memberships, association involvement and industry coverage that confirm the specialization.' },
]

export default function InsuranceAgenciesPage() {
  return (
    <main>
      <JsonLd
        data={[
          industryServiceSchema({ name: 'Commercial Insurance Agency Distribution', description: DESCRIPTION, href: HREF, audience: 'Independent Commercial Insurance Agencies' }),
          breadcrumbSchema(CRUMBS.map((c) => (c.label === 'Commercial Insurance' ? { ...c, href: HREF } : c))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Commercial Insurance"
        title="Modern Distribution for Commercial Insurance Agencies"
        line="Win new commercial accounts and develop more opportunities across your existing book."
        secondary={{ label: 'How commercial accounts are developed', href: '#commercial-accounts' }}
      >
        <p>
          The right commercial account may already be researching coverage, evaluating alternatives or preparing for its
          next renewal.
        </p>
        <p>
          We help independent agencies build authority within their target industries, reach businesses aligned with
          their appetite and create qualified opportunities for producers.
        </p>
      </DistHero>

      <DistSection
        id="opportunity"
        number="02"
        eyebrow="The commercial opportunity"
        title="Where will your next generation of commercial accounts come from?"
        message="New business production depends on specialization, timing and producer time."
        tone="white"
        scope={['New business production', 'Industry specialization', 'Carrier appetite', 'Renewal timing', 'Producer capacity', 'Existing account opportunities']}
        scopeLabel="What shapes commercial growth"
      >
        <p>
          The strongest agencies are known for specific industries. Accounts in those industries, aligned with carrier
          appetite and approached before renewal, are the most likely to become new business. Opportunities in the
          existing book matter just as much.
        </p>
      </DistSection>

      <DistSection
        id="commercial-accounts"
        number="03"
        eyebrow="Commercial opportunity model"
        title="Two sources of commercial opportunity."
        message="New demand comes from accounts you do not yet write. Book expansion comes from relationships you already have."
        tone="teal"
        visual={<JourneyExplorer label="Commercial opportunity model" scenarios={MODEL} />}
      >
        <p>Select a source to follow an illustrative path from opportunity to producer conversation.</p>
      </DistSection>

      <DistSection
        id="organic"
        number="04"
        eyebrow="Organic distribution"
        title="Become easier to find within the industries you insure."
        message="Business owners and decision-makers research risks and agencies before they request a quote."
        tone="white"
        visual={<QuestionExplorer label="Commercial buyer research" scenarios={QUESTIONS} signals={SIGNALS} />}
        scope={['AI search visibility', 'AEO and GEO', 'Commercial insurance SEO', 'Industry resources', 'Risk education', 'Educational videos', 'Local and regional authority']}
        scopeLabel="What builds discoverability"
      >
        <p>We help agencies publish the industry knowledge their producers already have, so the agency is easier to find and evaluate during that research.</p>
        <InlineLink href="/organic-distribution">Explore AI search visibility and Organic Distribution</InlineLink>
      </DistSection>

      <EditorialIndex
        id="industries-served"
        number="05"
        tone="cream"
        eyebrow="Industry specialization"
        title="Built around the industries you write."
        intro={<p>We apply distribution to one or two specializations at a time, so content, account research and campaigns reinforce each other.</p>}
        rows={[
          { name: 'Construction', body: 'Contractors, subcontractors and builders with complex liability and surety needs.' },
          { name: 'Manufacturing', body: 'Product liability, property and supply chain risks across manufacturing operations.' },
          { name: 'Transportation', body: 'Fleet, cargo and logistics risks for carriers and logistics operators.' },
          { name: 'Commercial real estate', body: 'Property owners, managers and developers with portfolio and liability exposures.', href: '/commercial-real-estate', linkLabel: 'Distribution for commercial real estate' },
          { name: 'Hospitality', body: 'Hotels, restaurants and venues with property, liability and liquor exposures.' },
          { name: 'Healthcare', body: 'Practices and facilities with professional liability and regulatory considerations.' },
          { name: 'Professional services', body: 'Firms with professional liability, cyber and management liability needs.' },
          { name: 'Wholesale and distribution', body: 'Inventory, transit and product risks across distribution businesses.' },
        ]}
      />

      <DistributionApplication
        number="06"
        tone="white"
        title="Organic, Direct and Paid, applied to commercial insurance."
        intro={<p>An agency may begin with one capability or combine all three, depending on its specializations, markets and producer capacity.</p>}
        organic={{
          body: 'Build discoverability within the industries the agency wants to serve through industry resources, risk education, educational video, SEO, AEO and GEO.',
          items: ['AEO', 'GEO', 'Insurance SEO', 'Risk education', 'Video'],
          link: 'Explore AI search visibility and Organic Distribution',
        }}
        direct={{
          body: 'Reach priority commercial accounts aligned with carrier appetite, timed to renewals, through account research, personalized email, LinkedIn and structured follow-up.',
          items: ['Account research', 'Renewal timing', 'Personalized email', 'LinkedIn', 'Follow-up'],
          link: 'See how we develop access to priority accounts',
        }}
        paid={{
          body: 'Create educational campaigns around target industries, risk considerations and commercial needs on Meta, Google and YouTube, with landing pages that qualify interest.',
          items: ['Meta Ads', 'Google Ads', 'YouTube Ads', 'Industry campaigns', 'Booking'],
          link: 'Explore educational advertising and Paid Distribution',
        }}
        engagement="We follow up inquiries and replies, qualify accounts against your appetite and book producer conversations with full context on the account and its need."
      />

      <CapacityOutcomes
        id="producer-capacity"
        number="07"
        tone="teal"
        eyebrow="Producer capacity & measurement"
        title="Give producers more time to advise and write business."
        support={['Account research', 'Content preparation', 'Distribution', 'Initial engagement', 'Follow-up', 'Qualification', 'Appointment coordination']}
        measures={[
          { name: 'Qualified conversations', body: 'Producer conversations with accounts that fit your appetite.' },
          { name: 'Submission opportunities', body: 'Accounts ready for submission to carriers.' },
          { name: 'Quoted accounts', body: 'Submissions that received a quote.' },
          { name: 'Bound accounts', body: 'Quoted accounts that became policies.' },
          { name: 'Bound premium', body: 'Premium written on bound accounts.' },
          { name: 'Commission revenue', body: 'Revenue earned on new and expanded business.' },
          { name: 'Recovered opportunities', body: 'Previous quotes and lapsed accounts reopened.' },
          { name: 'Book expansion', body: 'Additional lines written within existing accounts.' },
        ]}
        note="Licensed professionals retain responsibility for coverage advice, quotations and regulated activities."
      >
        <p>We run the work around the producer conversation, so producers spend their time advising accounts and placing coverage.</p>
      </CapacityOutcomes>

      <LatestIntelligence industry="commercial-insurance" title="Commercial insurance intelligence" />

      <DistFaq title="Commercial insurance distribution, answered." items={FAQ} />

      <RelatedIndustries
        links={[
          { label: 'Financial Services', href: '/financial-services', body: 'How distribution applies across financial services.' },
          { label: 'B2B', href: '/b2b', body: 'Distribution for relationship-driven B2B markets.' },
          { label: 'Commercial Real Estate', href: '/commercial-real-estate', body: 'Owner, investor and occupier relationships.' },
        ]}
      />

      <DistCta
        title="Which commercial accounts should your agency be writing next?"
        body="Tell us about your specializations, carrier appetite and producer capacity. We'll recommend the distribution worth building first."
      />
    </main>
  )
}
