import type { Metadata } from 'next'
import { LatestIntelligence } from '@/components/blog/latest-intelligence'
import {
  CrossCapabilities,
  DistCta,
  DistFaq,
  DistHero,
  DistSection,
  JsonLd,
  StageGrid,
  breadcrumbSchema,
  industryServiceSchema,
} from '@/components/distribution/kit'
import { SiloDiagram } from '@/components/distribution/silo-diagram'

const TITLE = 'B2B Distribution: Paid, Direct & Organic | Soinix'
const DESCRIPTION =
  'Coordinated paid, direct and organic distribution for relationship-driven B2B companies with complex sales: Meta, YouTube and Google Ads, account-led outreach, AEO and SEO.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/b2b' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/b2b' },
}

const CRUMBS = [{ label: 'Home', href: '/' }, { label: 'Industries' }, { label: 'B2B' }]

const FAQ = [
  {
    q: 'What kind of B2B companies do you work with?',
    a: 'Relationship-driven B2B companies with considered, high-value sales: professional services, specialized firms, technology and service providers with defined target markets and sales cycles measured in weeks or months.',
  },
  {
    q: 'Do you replace our sales team?',
    a: 'No. We build and run distribution that creates qualified conversations, then hand off to your team. Your people own the relationship and the close.',
  },
  {
    q: 'Do B2B companies need all three distribution paths?',
    a: 'Not always. Some markets are best reached through direct distribution alone; others need paid and organic to build familiarity first. We recommend the mix based on market size, deal value, buyer awareness and existing demand.',
  },
]

export default function B2bPage() {
  return (
    <main>
      <JsonLd
        data={[
          industryServiceSchema({ name: 'B2B Modern Distribution', description: DESCRIPTION, href: '/b2b', audience: 'B2B Companies' }),
          breadcrumbSchema(CRUMBS.map((c) => (c.label === 'B2B' ? { ...c, href: '/b2b' } : c))),
        ]}
      />
      <DistHero
        crumbs={CRUMBS}
        eyebrow="B2B"
        title="Modern Distribution for B2B Companies"
        line="Paid, direct and organic channels coordinated around the market you want to win."
        secondary={{ label: 'Why channels fail in silos', href: '#silos' }}
      >
        <p>
          B2B growth rarely stalls because a company lacks a channel. It stalls because paid media, outbound, content and
          relationships run separately, each optimizing for its own numbers.
        </p>
        <p>We build distribution that coordinates all of them around the same accounts, the same message and the same pipeline.</p>
      </DistHero>

      <DistSection
        id="silos"
        number="02"
        eyebrow="The Problem"
        title="Most B2B distribution runs in silos."
        message="Marketing runs ads. Sales runs outbound. Content publishes on its own calendar. Nobody owns how the market actually experiences the company."
        tone="white"
        visual={<SiloDiagram />}
      >
        <p>
          A target account might see an ad, receive an unrelated cold email and find content that speaks to a different
          buyer. Each channel reports success while the account stays unconvinced.
        </p>
      </DistSection>

      <StageGrid
        id="fit"
        tone="cream"
        eyebrow="Where We Fit"
        title="Built for relationship-driven, complex sales."
        intro={<p>We are selective about which B2B companies we serve. The model works best where each relationship carries real value.</p>}
        stages={[
          { number: '03', title: 'Defined target markets', body: 'A clear view of which accounts, industries or geographies the company wants to win.' },
          { number: '04', title: 'High deal value', body: 'Each new relationship is valuable enough to justify coordinated, multi-channel attention.' },
          { number: '05', title: 'Considered sales cycles', body: 'Buyers research, compare and involve multiple stakeholders before they commit.' },
          { number: '06', title: 'A team ready to sell', body: 'Sales or principals who can take qualified conversations and turn them into relationships.' },
        ]}
      />

      <StageGrid
        id="coordination"
        tone="teal"
        eyebrow="How It Coordinates"
        title="One market. Three paths. One pipeline."
        stages={[
          { number: '07', title: 'Organic builds credibility', body: 'AEO, SEO and content make the company the clear, credible answer when buyers research the problem.', items: ['AEO', 'SEO', 'Content Authority'] },
          { number: '08', title: 'Paid builds familiarity', body: 'Meta, YouTube and Google Ads keep the company in front of target markets and capture active demand.', items: ['Meta Ads', 'YouTube Ads', 'Google Ads'] },
          { number: '09', title: 'Direct creates access', body: 'Account-led outreach reaches named decision-makers with a reason to talk now.', items: ['Market Intelligence', 'Cold Email', 'Direct Outreach'] },
          { number: '10', title: 'Engagement qualifies', body: 'Every response, inquiry and reply is followed up, qualified and handed off with context.', items: ['Follow-Up', 'Qualification', 'Handoff'] },
        ]}
      />

      <LatestIntelligence industry="b2b" title="B2B intelligence" />
      <CrossCapabilities
        title="Explore each distribution capability."
        body="Each path is a full capability on its own. For B2B companies, the advantage comes from running them together."
      />

      <DistFaq title="B2B distribution, answered." items={FAQ} />

      <DistCta
        title="Coordinate your distribution around the market you want to win."
        body="Tell us about your target market, deal value and sales cycle. We'll recommend the distribution mix worth building first."
      />
    </main>
  )
}
