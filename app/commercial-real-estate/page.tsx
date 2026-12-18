import type { Metadata } from 'next'
import { Faq, IndustryFinalCta, RelatedLinks } from '@/components/industry/kit'
import { JsonLd, breadcrumbSchema, industryServiceSchema } from '@/components/distribution/kit'
import {
  CreDirectAndPaid,
  CreHero,
  CreMeasurement,
  CreOrganic,
  CrePriorityMarkets,
  CreProblem,
  CreRelationshipMap,
} from '@/components/pages/commercial-real-estate/sections'

const TITLE = 'Commercial Real Estate Marketing & Distribution | Soinix'
const DESCRIPTION =
  'We help commercial real estate firms build authority and reach owners, investors and occupiers through AI search, direct outreach and paid campaigns.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/commercial-real-estate' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: '/commercial-real-estate' },
}

const FAQ = [
  {
    q: 'How can commercial real estate firms improve AI search visibility?',
    a: 'Publish specific, consistent expertise that AI systems can find and cite: market pages for each metro and submarket, recurring asset-class reports, owner education and clear broker profiles. Visibility improves when the content answers the exact questions owners and investors ask. No one can guarantee placement in AI answers.',
  },
  {
    q: 'Can distribution focus on a specific asset class?',
    a: 'Yes. Most programs start with one asset class, such as industrial, multifamily or medical office, so the content, owner research and campaigns all reinforce the same specialization.',
  },
  {
    q: 'Can you help us enter new geographic markets?',
    a: 'Yes. We build market pages and local reports, map the owners and investors in the new territory and run targeted outreach and campaigns there, so your firm becomes familiar before you need the business.',
  },
  {
    q: 'How do you identify relevant property owners?',
    a: 'We combine ownership and property data with signals such as hold period, lease expirations, recent financing and repositioning activity, then prioritize owners by fit with your asset class and market. You review the target list before any outreach.',
  },
  {
    q: 'Can you support investment sales and leasing teams?',
    a: 'Yes. Investment sales programs focus on owners and investors. Leasing programs focus on occupiers and landlords. Each one gets its own targeting, messaging and measurement.',
  },
  {
    q: 'Can we start with a single market?',
    a: 'Yes, and we usually recommend it. One market and one asset class let us prove the system before expanding to adjacent territories.',
  },
  {
    q: 'How do you measure commercial real estate opportunities?',
    a: 'We track market visibility, qualified owner conversations, investor relationships, valuation inquiries, potential listings, leasing opportunities and qualified assignments. We report pipeline value and closed transactions where your data supports attribution.',
  },
]

export default function CommercialRealEstatePage() {
  return (
    <main>
      <JsonLd
        data={[
          industryServiceSchema({
            name: 'Commercial Real Estate Distribution',
            description: DESCRIPTION,
            href: '/commercial-real-estate',
            audience: 'Commercial Real Estate Firms and Brokerages',
          }),
          breadcrumbSchema([
            { label: 'Home', href: '/' },
            { label: 'Commercial Real Estate', href: '/commercial-real-estate' },
          ]),
        ]}
      />
      <CreHero />
      <CreProblem />
      <CreRelationshipMap />
      <CrePriorityMarkets />
      <CreOrganic />
      <CreDirectAndPaid />
      <CreMeasurement />
      <Faq id="cre-faq-heading" title="Commercial real estate distribution, answered." items={FAQ} />
      <IndustryFinalCta
        title="Which market do you want to become known in next?"
        body="We'll look at your asset classes, target markets, owner and investor relationships and current visibility to identify where a more deliberate distribution system could open the most future transactions."
      />
      <RelatedLinks
        links={[
          { label: 'Organic Distribution', href: '/organic-distribution', body: 'AEO, AI search and SEO that build discovery.' },
          { label: 'Direct Distribution', href: '/direct-distribution', body: 'Account-led outreach that creates access.' },
          { label: 'Paid Distribution', href: '/paid-distribution', body: 'Google, YouTube and Meta Ads that create demand.' },
          { label: 'B2B', href: '/b2b', body: 'Distribution for relationship-driven B2B markets.' },
          { label: 'Commercial Insurance', href: '/insurance-agencies', body: 'New commercial accounts and growth from the existing book.' },
        ]}
      />
    </main>
  )
}
