import type { Metadata } from 'next'
import { LatestIntelligence } from '@/components/blog/latest-intelligence'
import { CrossCapabilities, DistCta, DistFaq, DistHero, DistSection, JsonLd, breadcrumbSchema, industryServiceSchema } from '@/components/distribution/kit'
import { CapacityOutcomes, DistributionApplication, InlineLink, RelatedIndustries } from '@/components/industry/modern'
import { AumDrivers } from '@/components/industry/aum-drivers'
import { QuestionExplorer } from '@/components/industry/question-explorer'

const TITLE = 'Wealth Management Distribution & Client Acquisition | Soinix'
const DESCRIPTION =
  'We help wealth management firms and RIAs reach business owners, executives and COIs through coordinated paid, direct and organic distribution channels.'
const HREF = '/financial-services/wealth-management'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: HREF },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: HREF },
}

const CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Financial Services', href: '/financial-services' },
  { label: 'Wealth Management & RIAs' },
]

const FAQ = [
  {
    q: 'How can a wealth management firm improve organic AUM growth?',
    a: 'Separate market movement and acquisitions from growth driven by relationships. Organic growth comes from new households and additional assets from existing clients, less outflows. Distribution supports that growth by making the firm discoverable, developing priority relationships and keeping clients engaged.',
  },
  {
    q: 'How do RIAs become visible in AI search?',
    a: 'Publish clear, accurate answers to the questions your priority households ask, keep firm and advisor information consistent across the web and earn credible third-party references. That improves the likelihood of being referenced. No one can guarantee inclusion in AI answers.',
  },
  {
    q: 'Can you help us reach HNW and UHNW households?',
    a: 'Yes, where that is your focus. We do not assume every firm targets the same segment. We define the households you serve best, then build the content, relationships and campaigns around their decisions, such as liquidity events, executive compensation or retirement transitions.',
  },
  {
    q: 'Do you work with centers of influence?',
    a: 'Yes. Direct distribution can develop relationships with CPAs, estate attorneys, M&A advisors, family offices and other professionals who already advise your priority households.',
  },
  {
    q: 'Can distribution support expansion into new regional markets?',
    a: 'Yes. We build local and regional discoverability, map relevant households and professional relationships in the new market and run approved campaigns there, whether your ambitions are regional or national.',
  },
  {
    q: 'We already have a marketing team. How would this work?',
    a: 'We work alongside existing teams. Many firms use us to operate the distribution channels their team does not have capacity to run, while brand, compliance and approvals stay with the firm.',
  },
  {
    q: 'How do you measure new client opportunities?',
    a: 'We track AI search visibility, qualified inquiries, strategic relationships developed, new household opportunities and prospective assets. Where your data supports attribution, we report net new assets alongside them.',
  },
]

const QUESTIONS = [
  { id: 'owners', tab: 'Business owners', question: 'Which wealth management firms help business owners prepare for a liquidity event?' },
  { id: 'executives', tab: 'Corporate executives', question: 'How should I evaluate an advisor who understands concentrated stock positions?' },
  { id: 'hnw', tab: 'HNW and UHNW households', question: 'What should a family with significant assets look for in a wealth management firm?' },
  { id: 'retirement', tab: 'Approaching retirement', question: 'What should I look for in a wealth management firm before retirement?' },
]

const SIGNALS = [
  { name: 'A resource that answers the question', body: 'An article, guide or video that addresses this exact decision clearly and accurately.' },
  { name: 'Clear market positioning', body: 'An unambiguous statement of who the firm serves and the situations it specializes in.' },
  { name: 'Credible, visible expertise', body: 'Advisor profiles, credentials and depth of coverage on the topic.' },
  { name: 'Consistent third-party references', body: 'Mentions in publications, directories and professional networks that confirm the firm is who it says it is.' },
]

export default function WealthManagementPage() {
  return (
    <main>
      <JsonLd
        data={[
          industryServiceSchema({ name: 'Wealth Management Distribution', description: DESCRIPTION, href: HREF, audience: 'Wealth Management Firms and RIAs' }),
          breadcrumbSchema(CRUMBS.map((c) => (c.href ? c : { ...c, href: HREF }))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Wealth Management & RIAs"
        title="Modern Distribution for Wealth Management Firms & RIAs"
        line="Build market authority and develop the relationships behind organic AUM growth."
        secondary={{ label: 'Explore organic AUM growth', href: '#aum-growth' }}
      >
        <p>
          Your firm may already manage significant assets. The next stage of growth depends on which households know
          your firm, where they discover your expertise and who they trust when a financial decision becomes relevant.
        </p>
        <p>We build and operate distribution around the clients, strategic relationships and markets your firm wants to develop.</p>
      </DistHero>

      <DistSection
        id="opportunity"
        number="02"
        eyebrow="The commercial opportunity"
        title="Where will your next wave of net new assets come from?"
        message="Understanding the source of growth is essential when deciding where to invest in business development."
        tone="white"
        scope={['Organic AUM growth', 'Net new assets', 'New client relationships', 'Additional assets from existing households', 'Expansion into priority markets']}
        scopeLabel="Where relationship-driven growth comes from"
      >
        <p>
          A growing balance can reflect market performance, acquisitions, new client relationships and additional
          assets from existing households. Only some of those are the result of how the firm develops relationships.
        </p>
      </DistSection>

      <DistSection
        id="aum-growth"
        number="03"
        eyebrow="Organic AUM growth"
        title="Separate what the market does from what your relationships do."
        message="Organic growth is the part of AUM movement your firm can influence through distribution."
        tone="teal"
        visual={<AumDrivers />}
      >
        <p>Switch between total AUM movement and organic growth to see which drivers come from new and existing relationships.</p>
      </DistSection>

      <DistSection
        id="discovery"
        number="04"
        eyebrow="Organic discovery"
        title="Be present when the right households start asking questions."
        message="Households research major financial decisions long before they schedule a meeting."
        tone="white"
        visual={<QuestionExplorer label="Household research" scenarios={QUESTIONS} signals={SIGNALS} />}
      >
        <p>
          We help firms become a credible answer to those questions through educational resources, clear market
          positioning and visible expertise across AI search and traditional search.
        </p>
        <InlineLink href="/organic-distribution">Explore Organic Distribution</InlineLink>
      </DistSection>

      <DistributionApplication
        id="relationships"
        number="05"
        tone="cream"
        title="Develop priority relationships across every channel."
        intro={
          <p>
            Firms target different households, from business owners to retiring families. We build distribution around
            your segments and around your regional or national growth ambitions.
          </p>
        }
        organic={{
          body: 'Establish authority around the questions your priority households ask, through AEO, GEO and SEO, expert-led articles, video and market-specific resources.',
          items: ['AEO', 'GEO', 'SEO', 'Expert content', 'Video', 'Local authority'],
          link: 'Explore AI search visibility and Organic Distribution',
        }}
        direct={{
          body: 'Develop relationships with business owners, executives, family offices, CPAs, attorneys, M&A advisors and other relevant centers of influence through research-led, personalized outreach.',
          items: ['Market intelligence', 'COI relationships', 'Personalized email', 'LinkedIn', 'Follow-up'],
          link: 'See how we develop access to priority relationships',
        }}
        paid={{
          body: 'Expand visibility in priority markets through approved educational campaigns on Meta, Google and YouTube, with landing pages that qualify interest and book introductory conversations.',
          items: ['Meta Ads', 'Google Ads', 'YouTube Ads', 'Educational campaigns', 'Booking'],
          link: 'Explore educational advertising and Paid Distribution',
        }}
        engagement="We follow up every inquiry, qualify interest against your criteria and coordinate introductions with your advisors, within your compliance approval process."
      />

      <CapacityOutcomes
        id="capacity"
        number="06"
        tone="white"
        eyebrow="Advisor capacity & outcomes"
        title="More time for the relationships your advisors are equipped to manage."
        support={['Research', 'Content preparation', 'Distribution', 'Initial engagement', 'Qualification', 'Follow-up']}
        measures={[
          { name: 'AI search visibility', body: 'How often and how accurately the firm appears for priority questions.' },
          { name: 'Qualified inquiries', body: 'Inquiries that meet your household and fit criteria.' },
          { name: 'Strategic relationships', body: 'Centers of influence and professional relationships developed.' },
          { name: 'New household opportunities', body: 'Prospective clients in active conversation with an advisor.' },
          { name: 'Prospective assets', body: 'Assets associated with qualified opportunities.' },
          { name: 'Net new assets', body: 'Reported where your data supports attribution.' },
        ]}
        note="Advisor capacity is an outcome too: hours returned to client work when research, preparation and follow-up are run as a system."
      >
        <p>We operate the business development work that does not require an advisor, so advisor time goes to discovery meetings, advice and client relationships.</p>
      </CapacityOutcomes>

      <CrossCapabilities
        title="Explore each distribution capability."
        body="Each capability is a complete system on its own. For wealth management firms, the strongest results usually come from Organic first, supported by Direct relationships with centers of influence."
      />

      <LatestIntelligence industry="wealth-management" title="Wealth management intelligence" />

      <DistFaq title="Wealth management distribution, answered." items={FAQ} />

      <RelatedIndustries
        links={[
          { label: 'Financial Services', href: '/financial-services', body: 'How distribution applies across financial services.' },
          { label: 'Financial Advisors', href: '/financial-services/financial-advisors', body: 'Professional authority for individual advisors.' },
        ]}
      />

      <DistCta
        title="Where should your next generation of client relationships come from?"
        body="Tell us about your priority households, markets and growth goals. We'll identify where distribution could contribute most to organic growth."
      />
    </main>
  )
}
