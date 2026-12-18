import type { Metadata } from 'next'
import { DistCta, DistFaq, DistHero, DistSection, JsonLd, breadcrumbSchema, industryServiceSchema } from '@/components/distribution/kit'
import { DistributionApplication, EditorialIndex, InlineLink, RelatedIndustries } from '@/components/industry/modern'
import { JourneyExplorer } from '@/components/industry/journey-explorer'

const TITLE = 'Client Acquisition for Financial Services Firms | Soinix'
const DESCRIPTION =
  'We help financial firms reach ideal clients, COIs and referral partners through paid, direct and organic channels that create qualified conversations.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/financial-services' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/financial-services' },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'Industries' }, { label: 'Financial Services' }]

const FAQ = [
  {
    q: 'What is Modern Distribution for financial services?',
    a: 'Modern Distribution is how we build and operate the channels that make a financial firm discoverable and reachable: organic distribution for AI search and SEO, direct distribution for priority relationships and paid distribution for educational campaigns. Engagement and qualification connect all three to your advisors.',
  },
  {
    q: 'Which financial services firms do you work with?',
    a: 'Wealth management firms and RIAs, individual financial advisors and advisor teams, and independent commercial insurance agencies. Each has its own page explaining how distribution applies to that market.',
  },
  {
    q: 'How do prospective clients find financial firms today?',
    a: 'Many begin with a question in Google or an AI assistant such as ChatGPT, then read educational resources, compare firm and advisor profiles and ask for introductions. Being clear and credible during that research makes the first conversation more likely.',
  },
  {
    q: 'Do we need all three distribution capabilities?',
    a: 'No. Some firms begin with Organic Distribution to build authority, others with Direct Distribution to develop specific relationships. We recommend a combination based on your market, objectives and internal capacity.',
  },
  {
    q: 'How does this work with compliance review?',
    a: 'We build approval into the workflow. Content, campaigns and outreach messaging are prepared for your compliance team to review before anything is published or sent. We do not provide investment, tax or legal advice.',
  },
]

const DISCOVERY = [
  {
    id: 'owner',
    tab: 'Business owner',
    question: 'How should I prepare financially before selling my business?',
    steps: [
      { label: 'Financial question' },
      { label: 'AI search and traditional search' },
      { label: 'Educational resources' },
      { label: 'Relevant firms and professionals' },
      { label: 'Expertise evaluated' },
      { label: 'Introductory conversation' },
    ],
    explanation:
      'A liquidity event is a long planning window. Owners often research tax, timing and wealth planning questions well before they speak with anyone, so the firms that publish useful guidance are already familiar when it is time to choose.',
  },
  {
    id: 'planning',
    tab: 'Financial planning client',
    question: 'What should I look for in a financial advisor before retirement?',
    steps: [
      { label: 'Life-stage question' },
      { label: 'AI search and traditional search' },
      { label: 'Guides, videos and FAQs' },
      { label: 'Advisor profiles and specialties' },
      { label: 'Approach and values compared' },
      { label: 'Introductory conversation' },
    ],
    explanation:
      'Planning clients compare how advisors think, not only what they offer. Clear specialization, educational content and an accessible professional profile help them understand whether an advisor is the right fit.',
  },
  {
    id: 'insurance',
    tab: 'Commercial insurance buyer',
    question: 'Which insurance agencies understand construction contractors?',
    steps: [
      { label: 'Coverage or risk question' },
      { label: 'AI search and traditional search' },
      { label: 'Industry risk resources' },
      { label: 'Agencies with relevant specialization' },
      { label: 'Experience evaluated' },
      { label: 'Producer conversation' },
    ],
    explanation:
      'Commercial buyers look for agencies that understand their industry. Industry-specific risk education and visible specialization help an agency be considered before the renewal conversation begins.',
  },
]

export default function FinancialServicesPage() {
  return (
    <main>
      <JsonLd
        data={[
          industryServiceSchema({ name: 'Financial Services Modern Distribution', description: DESCRIPTION, href: '/financial-services', audience: 'Financial Services Firms' }),
          breadcrumbSchema(CRUMBS.map((c) => (c.label === 'Financial Services' ? { ...c, href: '/financial-services' } : c))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Financial Services"
        title="Modern Distribution for Financial Services"
        line="Build authority where financial decisions begin."
        secondary={{ label: 'How client discovery works', href: '#discovery' }}
      >
        <p>
          Prospective clients can research a financial decision, compare firms and evaluate professional expertise long
          before they speak with an advisor.
        </p>
        <p>
          We build and operate organic, direct and paid distribution around the markets you want to reach and the
          relationships you want to develop.
        </p>
      </DistHero>

      <DistSection
        id="market-shift"
        number="02"
        eyebrow="The market shift"
        title="The first conversation may happen without you."
        message="Before any introduction takes place, prospective clients are already forming an opinion about whose expertise is relevant."
        tone="white"
        scope={['ChatGPT', 'Gemini', 'Perplexity', 'Google AI Overviews', 'Google Search', 'YouTube']}
        scopeLabel="Where financial research happens"
      >
        <p>
          A business owner preparing for an exit might research wealth management firms through ChatGPT. An executive
          might compare financial advisors through Google. A CFO might look for an insurance agency that understands
          their industry.
        </p>
        <p>
          Firms that are visible, credible and clearly positioned during that research enter the conversation already
          understood. Firms that are absent are rarely considered, however strong their expertise.
        </p>
      </DistSection>

      <DistSection
        id="discovery"
        number="03"
        eyebrow="Client discovery"
        title="How client discovery works."
        message="Each client type starts with a different question. The journey from question to conversation follows a similar shape."
        tone="teal"
        visual={<JourneyExplorer label="Client discovery journey" scenarios={DISCOVERY} />}
      >
        <p>Select a client type to follow an illustrative discovery journey, from the first question to an introductory conversation.</p>
      </DistSection>

      <EditorialIndex
        id="specializations"
        number="04"
        tone="white"
        eyebrow="Specializations"
        title="Different markets. Different relationships."
        intro={<p>Financial services is not one market. We apply distribution differently for firms, individual advisors and commercial insurance agencies.</p>}
        rows={[
          { name: 'Wealth Management & RIAs', body: 'Organic AUM growth through new households, additional assets and centers of influence.', href: '/financial-services/wealth-management', linkLabel: 'Explore wealth management' },
          { name: 'Financial Advisors', body: 'Professional authority and market presence for advisors building their own practice, including under a larger brand.', href: '/financial-services/financial-advisors', linkLabel: 'Explore financial advisors' },
          { name: 'Commercial Insurance', body: 'New commercial accounts and book expansion for independent agencies within their target industries.', href: '/insurance-agencies', linkLabel: 'Explore commercial insurance' },
        ]}
      />

      <DistributionApplication
        number="05"
        tone="cream"
        title="Three ways to build distribution in financial services."
        intro={
          <p>
            A firm may choose Organic, Direct, Paid or a combination, depending on its market, objectives and internal
            capacity. Organic usually comes first, because every other channel sends prospects to look you up.
          </p>
        }
        organic={{
          body: 'We build visibility across AI search, traditional search and educational channels through AEO, GEO and SEO, expert-led articles and video, and the technical foundation that lets search engines and AI systems understand your firm.',
          items: ['AEO', 'GEO', 'AI search visibility', 'SEO', 'Educational content', 'Video'],
          link: 'Explore AI search visibility and Organic Distribution',
        }}
        direct={{
          body: 'We research the markets, households and professional relationships you want to develop, then build access through personalized email, LinkedIn, educational touchpoints and structured follow-up.',
          items: ['Market intelligence', 'COI relationships', 'Personalized email', 'LinkedIn', 'Follow-up'],
          link: 'See how we develop access to priority relationships',
        }}
        paid={{
          body: 'We run approved educational campaigns on Meta, Google and YouTube, with video-led landing pages, qualification and appointment booking, so priority audiences meet your expertise before they meet your team.',
          items: ['Meta Ads', 'Google Ads', 'YouTube Ads', 'Landing pages', 'Booking'],
          link: 'Explore educational advertising and Paid Distribution',
        }}
        engagement="Across all three, we manage initial engagement, qualification, appointment setting and CRM updates, then hand off each conversation with full context."
      />

      <DistSection
        id="engagement"
        number="06"
        eyebrow="Engagement"
        title="Your team takes the conversation when their expertise matters."
        message="We handle the work before the first meeting. Your advisors and producers step in when the conversation needs a licensed professional."
        tone="teal"
        scope={['Initial engagement', 'Trained SDR follow-up', 'Response management', 'Qualification', 'Appointment setting', 'Confirmation', 'CRM updates', 'Context-rich handoff']}
        scopeLabel="What we manage"
        note="Engagement operates around your existing compliance and approval processes. Licensed professionals retain responsibility for advice and regulated activities."
      >
        <p>
          Every inquiry and reply is followed up, qualified against criteria you define and booked with the right person.
          Each handoff includes what the prospect asked, what they read and why they reached out.
        </p>
        <InlineLink href="/direct-distribution">How engagement works within Direct Distribution</InlineLink>
      </DistSection>

      <DistFaq title="Financial services distribution, answered." items={FAQ} />

      <RelatedIndustries
        links={[
          { label: 'Wealth Management & RIAs', href: '/financial-services/wealth-management', body: 'Organic AUM growth and priority relationships.' },
          { label: 'Financial Advisors', href: '/financial-services/financial-advisors', body: 'Professional authority in the markets you serve.' },
          { label: 'Commercial Insurance', href: '/insurance-agencies', body: 'New commercial accounts and book expansion.' },
        ]}
      />

      <DistCta
        title="Where does your firm want to grow next?"
        body="Tell us about your markets, client segments and current visibility. We'll recommend the distribution worth building first."
      />
    </main>
  )
}
