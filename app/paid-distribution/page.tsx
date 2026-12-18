import type { Metadata } from 'next'
import { LatestIntelligence } from '@/components/blog/latest-intelligence'
import {
  CrossCapabilities,
  DistCta,
  DistFaq,
  DistHero,
  DistSection,
  IndustryApplications,
  JsonLd,
  StageGrid,
  breadcrumbSchema,
  serviceSchema,
} from '@/components/distribution/kit'
import { DiagramFrame, PaidFlowDiagram } from '@/components/distribution/diagrams'
import { ChannelArchitecture } from '@/components/distribution/channel-architecture'
import { ZeroFootprintArchitecture } from '@/components/intel/zero-footprint-architecture'

const TITLE = 'Paid Distribution for Financial Services & B2B | Soinix'
const DESCRIPTION =
  'We run Meta, YouTube and Google Ads for financial services and B2B firms, with compliant creative, conversion infrastructure and SDR follow-up built in.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/paid-distribution' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/paid-distribution' },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'Capabilities' }, { label: 'Paid Distribution' }]

const FAQ = [
  {
    q: 'What is paid distribution?',
    a: 'Paid distribution is the use of paid media, such as Meta Ads, YouTube Ads and Google Ads, as part of a complete system that turns attention into qualified conversations. It includes audience strategy, creative, landing pages, qualification, follow-up and measurement, not just media buying.',
  },
  {
    q: 'Do Meta Ads work for financial advisors and wealth management firms?',
    a: 'They can, when the audience, offer and message are designed around a specific client segment and the campaigns are reviewed for compliance. Meta is best used to create demand among people who are not yet searching, paired with qualification and fast follow-up.',
  },
  {
    q: 'When should a firm use Google Ads instead of Meta or YouTube?',
    a: 'Google Ads captures existing intent from people actively searching for a service. Meta creates demand before people search, and YouTube builds familiarity through education. Many firms need a combination, and the right mix depends on search demand, deal value and sales cycle.',
  },
  {
    q: 'Do you handle follow-up on paid leads?',
    a: 'Yes. Paid interest loses value quickly. Our SDR layer responds fast, qualifies, schedules and hands off context to your team so leads become conversations instead of aging in a CRM.',
  },
  {
    q: 'Can paid campaigns be compliant for regulated financial services firms?',
    a: 'We build campaigns with compliance review in mind: substantiated claims, appropriate disclosures, documented approvals and messaging your compliance team can review before launch. Your firm retains final approval.',
  },
]

export default function PaidDistributionPage() {
  return (
    <main>
      <JsonLd
        data={[
          serviceSchema({ name: 'Paid Distribution', description: DESCRIPTION, href: '/paid-distribution', serviceType: ['Meta Ads Management', 'YouTube Advertising', 'Google Ads Management', 'Paid Media Strategy'] }),
          breadcrumbSchema(CRUMBS.map((c) => (c.label === 'Paid Distribution' ? { ...c, href: '/paid-distribution' } : c))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Paid Distribution"
        title="Paid Distribution for Financial Services & B2B"
        line="Create demand, build familiarity and turn market attention into qualified conversations."
        secondary={{ label: 'See the channel architecture', href: '#channels' }}
        visual={
          <DiagramFrame
            label="Paid Distribution Flow"
            meta="Meta · YouTube · Google"
            steps={['Market', 'Meta, YouTube and Google', 'Attention and intent', 'Education', 'Qualification', 'Qualified conversation']}
          >
            <PaidFlowDiagram />
          </DiagramFrame>
        }
      >
        <p>
          We create demand and market presence at scale through paid media, educational creative, conversion
          infrastructure and structured engagement. Core mechanisms include Meta Ads, YouTube Ads and Google Ads.
        </p>
        <p>Paid distribution is not just running ads. It is building a system that turns attention into opportunity.</p>
      </DistHero>

      <DistSection
        id="meaning"
        number="02"
        eyebrow="What It Actually Means"
        title="Traffic alone is not distribution."
        message="Paid distribution connects targeting, creative, conversion, qualification and follow-up into one system."
        tone="white"
        scope={['Market & Audience', 'Offer & Message', 'Creative', 'Conversion', 'Qualification', 'Follow-Up', 'Measurement']}
        scopeLabel="One connected system"
      >
        <p>
          Most paid programs optimize for clicks and form fills. Those numbers rarely reflect whether the right people
          became real conversations. We design every layer around one question: did this create qualified opportunity
          for the firm?
        </p>
      </DistSection>

      <DistSection
        id="channels"
        number="03"
        eyebrow="Paid Channel Architecture"
        title="Meta creates demand. YouTube deepens familiarity. Google captures existing intent."
        tone="teal"
        visual={<ChannelArchitecture />}
        note="The right mix depends on the market. Many firms need two channels, not three, and some need one."
      >
        <p>
          Each channel meets the buyer at a different moment. We assign each one a specific job inside the system
          instead of running all three the same way.
        </p>
      </DistSection>

      <StageGrid
        id="strategy"
        tone="cream"
        eyebrow="Strategy & Creative"
        title="Built around the market before a single ad runs."
        intro={<p>The quality of a paid program is decided by who it targets, what it offers and what it says, long before bidding.</p>}
        stages={[
          { number: '04', title: 'Market & Audience Strategy', body: 'We define who the firm should reach, which segments justify paid investment and how audiences differ by channel.', items: ['Segment definition', 'Audience build', 'Geographic focus'] },
          { number: '05', title: 'Offer & Message Alignment', body: 'A clear reason to engage, matched to buyer awareness. Educational offers for cold audiences, direct offers for high intent.', items: ['Offer design', 'Message testing', 'Awareness mapping'] },
          { number: '06', title: 'Creative & Educational Content', body: 'Static, video and long-form creative that earns attention and builds credibility, reviewed for compliance before launch.', items: ['Static & video', 'Educational series', 'Compliance review'] },
        ]}
      />

      <StageGrid
        id="conversion"
        tone="white"
        eyebrow="Conversion & Qualification"
        title="Attention needs somewhere credible to land."
        stages={[
          { number: '07', title: 'Conversion Infrastructure', body: 'Landing pages, lead forms and booking flows built for the specific offer and audience, with tracking that connects spend to conversations.', items: ['Landing pages', 'Lead forms', 'Booking flows', 'Offline conversions'] },
          { number: '08', title: 'Qualification & Engagement', body: 'Qualification questions, routing and early engagement so the firm only spends time on interest that fits.', items: ['Qualification logic', 'Routing rules', 'CRM integration'] },
        ]}
      />

      <DistSection
        id="sdr"
        number="09"
        eyebrow="SDR Follow-Up"
        title="Paid interest loses value quickly."
        message="Speed and structure turn a form fill into a conversation."
        tone="deep"
        scope={['Rapid Response', 'Multi-Touch Follow-Up', 'Qualification Calls', 'Appointment Setting', 'Context-Rich Handoff']}
        scopeLabel="SDR Support"
        visual={<ZeroFootprintArchitecture />}
      >
        <p>
          Our SDR layer responds fast, follows up with structure, qualifies fit and schedules conversations, then hands
          your team the full context. Your people spend time with prospects, not chasing them.
        </p>
      </DistSection>

      <StageGrid
        id="optimization"
        tone="cream"
        eyebrow="Optimization & Intelligence"
        title="Optimized for conversations, not clicks."
        stages={[
          { number: '10', title: 'Retargeting & Nurture', body: 'Sequenced retargeting and nurture for people who engaged but are not ready, so familiarity compounds over a long decision cycle.', items: ['Video retargeting', 'Site retargeting', 'Email nurture'] },
          { number: '11', title: 'Media Optimization', body: 'Budget, audience and creative decisions driven by downstream quality: qualified calls and pipeline, not cost per lead alone.', items: ['Budget allocation', 'Creative rotation', 'Quality signals'] },
          { number: '12', title: 'Pipeline Intelligence', body: 'Reporting that connects channel, campaign and creative to qualified conversations, so leadership sees what paid is actually producing.', items: ['Channel attribution', 'Pipeline reporting', 'Cohort analysis'] },
        ]}
      />

      <LatestIntelligence distribution="paid" title="Paid distribution intelligence" />
      <CrossCapabilities
        current="paid"
        title="Paid works hardest when the other paths support it."
        body="Direct distribution reaches specific accounts paid cannot isolate. Organic distribution makes the firm credible when paid audiences go looking. Together they compound."
      />

      <IndustryApplications
        title="Paid distribution, applied to the markets we serve."
        items={[
          { industry: 'Financial Services', href: '/financial-services', body: 'Approved educational campaigns that introduce financial expertise to priority audiences.' },
          { industry: 'Wealth Management & RIAs', href: '/financial-services/wealth-management', body: 'Educational content and compliant campaigns that build familiarity with business owners, executives and pre-retirees.' },
          { industry: 'Financial Advisors', href: '/financial-services/financial-advisors', body: 'Build the advisor\u2019s own name with defined client segments through Meta, YouTube and local search intent.' },
          { industry: 'Commercial Insurance', href: '/insurance-agencies', body: 'Intent capture for commercial lines and niche-specific campaigns that create new business conversations.' },
          { industry: 'B2B', href: '/b2b', body: 'Account-aware paid media that warms target markets before direct outreach and captures active demand.' },
          { industry: 'Commercial Real Estate', href: '/commercial-real-estate', body: 'Market-specific owner campaigns and valuation inquiries that surface conversations before properties trade.' },
        ]}
      />

      <DistFaq title="Paid distribution, answered." items={FAQ} />

      <DistCta
        title="Build paid distribution that turns attention into opportunity."
        body="We'll look at your market, buyer awareness and existing demand to recommend where paid belongs in your distribution mix."
      />
    </main>
  )
}
