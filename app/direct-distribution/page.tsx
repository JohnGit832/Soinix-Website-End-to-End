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
import { DiagramFrame, DirectFunnelDiagram } from '@/components/distribution/diagrams'
import { CapitalSignalIntelligence } from '@/components/home-intel/sections'
import { RegionalSignalMatrix } from '@/components/intel/regional-signal-matrix'
import { OpportunityGraph } from '@/components/intel/opportunity-graph'
import { CapitalEventTimeline } from '@/components/intel/capital-event-timeline'
import { ZeroFootprintArchitecture } from '@/components/intel/zero-footprint-architecture'

const TITLE = 'Direct Distribution & Account-Led Outreach | Soinix'
const DESCRIPTION =
  'We map your market, prioritize accounts and run direct outreach and cold email for financial services and B2B firms, with structured follow-up and handoff.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/direct-distribution' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/direct-distribution' },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'Capabilities' }, { label: 'Direct Distribution' }]

const FAQ = [
  {
    q: 'What is direct distribution?',
    a: 'Direct distribution is a structured way to reach specific accounts, decision-makers and relationships directly. It combines market mapping, intelligence, account prioritization, relevant outreach, follow-up and qualification, so a firm creates access to the opportunities that matter most rather than broad reach.',
  },
  {
    q: 'How is direct distribution different from cold email?',
    a: 'Cold email is one mechanism. Direct distribution decides who to contact, why now and with what message before any outreach happens, then manages follow-up, qualification and handoff. The intelligence and prioritization are what make the outreach relevant.',
  },
  {
    q: 'What market intelligence do you use?',
    a: 'Depending on the market: capital events, executive transitions, business-owner liquidity, hiring and expansion signals, licensing data, carrier appetite and account fit. Signals inform timing; they do not replace strategy.',
  },
  {
    q: 'Do you send outreach in our name?',
    a: 'Outreach is designed with your firm and runs on infrastructure built to protect your domain reputation. Messaging is reviewed by your team, and compliance review is built in for regulated firms.',
  },
  {
    q: 'Is direct distribution right for wealth management firms and RIAs?',
    a: 'Often, yes. When the ideal client is specific, such as business owners approaching a sale or executives with concentrated equity, direct distribution reaches them with timing and relevance broad channels cannot match.',
  },
]

export default function DirectDistributionPage() {
  return (
    <main>
      <JsonLd
        data={[
          serviceSchema({ name: 'Direct Distribution', description: DESCRIPTION, href: '/direct-distribution', serviceType: ['Account-Based Outreach', 'Cold Email', 'Market Intelligence', 'TAM Mapping', 'Appointment Setting'] }),
          breadcrumbSchema(CRUMBS.map((c) => (c.label === 'Direct Distribution' ? { ...c, href: '/direct-distribution' } : c))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="Direct Distribution"
        title="Direct Distribution & Account-Led Outreach"
        line="Reach the accounts and relationships that matter most, with intelligence, relevance and timing."
        secondary={{ label: 'See capital before it moves', href: '#market-intelligence' }}
        visual={
          <DiagramFrame
            label="Direct Distribution Flow"
            meta="Universe → Access"
            steps={['Opportunity universe', 'Market intelligence filter', 'Prioritized accounts', 'Priority relationships', 'Access']}
          >
            <DirectFunnelDiagram />
          </DiagramFrame>
        }
      >
        <p>
          We create deliberate access to specific accounts and relationships through market intelligence,
          prioritization, direct engagement and structured follow-up.
        </p>
        <p>
          Some markets cannot be won through broad reach alone. We map the market, identify the right accounts, define
          why they should hear from the firm now, and run direct outreach that creates qualified conversations.
        </p>
      </DistHero>

      <DistSection
        id="reach-vs-access"
        number="02"
        eyebrow="Reach vs. Access"
        title="Reach is broad. Access is specific."
        message="Direct distribution is how a firm gets in front of the exact relationships it wants, rather than waiting for them to appear."
        tone="white"
      >
        <p>
          Paid and organic put a firm in front of a market. Direct distribution puts it in front of a named account, a
          specific decision-maker or a relationship that matters, with a reason to talk that is relevant to them now.
        </p>
      </DistSection>

      <DistSection
        id="opportunity-mapping"
        number="03"
        eyebrow="TAM & Opportunity Mapping"
        title="Start by seeing the whole market."
        message="Direct distribution is only as good as the market map underneath it."
        tone="cream"
        scope={['Total Addressable Market', 'Segment Definition', 'Account Universe', 'Geographic Concentration']}
        visual={<RegionalSignalMatrix />}
      >
        <p>
          We build a model of the full opportunity: which accounts fit, where they concentrate, and which segments are
          large enough and valuable enough to justify direct attention.
        </p>
      </DistSection>

      <CapitalSignalIntelligence />

      <DistSection
        id="timing"
        number="05"
        eyebrow="Timing Signals"
        title="Relevance depends on timing."
        message="The same message lands differently a month before a capital event than a year after it."
        tone="teal"
        scope={['Capital Events', 'Executive Transitions', 'Business-Owner Liquidity', 'Expansion & Hiring Signals']}
        visual={<CapitalEventTimeline />}
        note="Market intelligence is a timing layer inside direct distribution, not a standalone data product."
      />

      <DistSection
        id="account-prioritization"
        number="06"
        eyebrow="Account Prioritization"
        title="Decide where attention belongs."
        message="Not every account deserves the same effort. Prioritization is where strategy becomes action."
        tone="cream"
        scope={['Account Scoring', 'Relationship Paths', 'Centers of Influence', 'Partner Ecosystems']}
        visual={<OpportunityGraph />}
      >
        <p>
          We combine fit, timing and relationship proximity to rank accounts, and map the people and professional
          networks around them, so outreach starts with the opportunities most likely to become conversations.
        </p>
      </DistSection>

      <StageGrid
        id="activation"
        tone="white"
        eyebrow="Offer & Activation"
        title="Relevant outreach, run with discipline."
        stages={[
          { number: '07', title: 'Offer & Message Alignment', body: 'A specific reason to talk for each segment and account tier, written for the decision-maker, not a generic pitch.', items: ['Segment messaging', 'Offer design', 'Compliance review'] },
          { number: '08', title: 'Campaign Infrastructure', body: 'Sending infrastructure, data hygiene and deliverability built to protect the firm\u2019s domain and reputation.', items: ['Domain setup', 'Deliverability', 'List hygiene'] },
          { number: '09', title: 'Direct Activation', body: 'Cold email, selective LinkedIn and trigger-based outreach, sequenced and personalized by account priority.', items: ['Cold email', 'Selective LinkedIn', 'Trigger-based outreach'] },
          { number: '10', title: 'Engagement & Follow-Up', body: 'Structured follow-up and response handling, so every reply is worked and no interested account is lost.', items: ['Response handling', 'Structured follow-up', 'Objection handling'] },
        ]}
      />

      <DistSection
        id="handoff"
        number="11"
        eyebrow="Qualification & Handoff"
        title="Your team meets prospects who are ready."
        message="We qualify, schedule and transfer context, so your people step in only when expertise is required."
        tone="deep"
        scope={['Qualification', 'Appointment Setting', 'Context Capture', 'CRM Handoff']}
        visual={<ZeroFootprintArchitecture />}
      />

      <StageGrid
        id="intelligence"
        tone="cream"
        eyebrow="Pipeline Intelligence"
        title="Every conversation makes the next one sharper."
        stages={[
          { number: '12', title: 'Pipeline Intelligence', body: 'Reporting by segment, account tier and message, connecting outreach to qualified conversations and pipeline.', items: ['Segment reporting', 'Reply analysis', 'Pipeline view'] },
          { number: '13', title: 'Continuous Refinement', body: 'What the market responds to feeds back into prioritization, messaging and the next wave of accounts.', items: ['Message iteration', 'Re-prioritization', 'Market feedback'] },
        ]}
      />

      <LatestIntelligence distribution="direct" title="Direct distribution intelligence" />
      <CrossCapabilities
        current="direct"
        title="Direct outreach lands better when the market already knows you."
        body="Paid distribution warms the accounts direct outreach targets. Organic distribution means a prospect who looks the firm up finds a credible, authoritative answer."
      />

      <IndustryApplications
        title="Direct distribution, applied to the markets we serve."
        items={[
          { industry: 'Financial Services', href: '/financial-services', body: 'Research-led access to the households, executives and professional relationships behind new client growth.' },
          { industry: 'Wealth Management & RIAs', href: '/financial-services/wealth-management', body: 'Reach business owners, executives and Centers of Influence around capital events, before assets move.' },
          { industry: 'Financial Advisors', href: '/financial-services/financial-advisors', body: 'Direct access to the niche markets and professional relationships an advisor wants to build a practice around.' },
          { industry: 'Commercial Insurance', href: '/insurance-agencies', body: 'Target accounts matched to carrier appetite, timed to renewals and business changes.' },
          { industry: 'B2B', href: '/b2b', body: 'Account-led outreach into defined target lists for complex, high-value sales.' },
          { industry: 'Commercial Real Estate', href: '/commercial-real-estate', body: 'Owner, investor and occupier relationships developed before the next listing, lease or acquisition.' },
        ]}
      />

      <DistFaq title="Direct distribution, answered." items={FAQ} />

      <DistCta
        title="Get in front of the relationships that matter most."
        body="We'll map your market, identify where the strongest accounts sit and show how direct distribution could reach them."
      />
    </main>
  )
}
