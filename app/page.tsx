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
import { DistCta, JsonLd } from '@/components/distribution/kit'

const TITLE = SITE.title
const DESCRIPTION = SITE.description

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE.url },
  twitter: { title: TITLE, description: DESCRIPTION },
}

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    email: SITE.email,
    logo: `${SITE.url}/brand/sgt-green.png`,
    description: DESCRIPTION,
    knowsAbout: ['Paid Distribution', 'Direct Distribution', 'Organic Distribution', 'Answer Engine Optimization', 'SEO', 'Meta Ads', 'YouTube Ads', 'Google Ads'],
  },
  { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url },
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
