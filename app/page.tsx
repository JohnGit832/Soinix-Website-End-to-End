import type { Metadata } from 'next'
import { SITE } from '@/lib/site'
import {
  DistributionMix,
  DistributionPaths,
  EngagementLayer,
  HomeHero,
  HowWeWork,
  WhoWeServe,
} from '@/components/home-intel/sections'
import { DistCta, JsonLd, ORGANIZATION_ID } from '@/components/distribution/kit'

const TITLE = SITE.title
const DESCRIPTION = SITE.description

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, url: SITE.url },
}

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    email: SITE.email,
    logo: `${SITE.url}/brand/sgt-green.png`,
    description: DESCRIPTION,
    slogan: 'Modern Distribution Infrastructure',
    knowsAbout: ['Modern Distribution Infrastructure', 'Paid Distribution', 'Direct Distribution', 'Organic Distribution', 'Answer Engine Optimization', 'AI Search Visibility', 'SEO', 'Meta Ads', 'YouTube Ads', 'Google Ads'],
    audience: [
      'Independent RIAs & Wealth Management Firms',
      'Financial Advisors',
      'Independent Commercial Insurance Agencies',
      'B2B Companies',
    ].map((name) => ({ '@type': 'BusinessAudience', name })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    publisher: { '@id': ORGANIZATION_ID },
  },
]

export default function HomePage() {
  return (
    <main>
      <JsonLd data={schema} />
      <HomeHero />
      <DistributionPaths />
      <DistributionMix />
      <WhoWeServe />
      <HowWeWork />
      <EngagementLayer />
      <DistCta
        title="Let's talk about the market you want to win."
        body="Tell us who you serve, where you want to grow and how your buyers decide. We'll recommend the paid, direct and organic mix worth building first."
      />
    </main>
  )
}
