import type { Metadata } from 'next'
import { Suspense } from 'react'
import { SITE } from '@/lib/site'
import { getPublishedPosts } from '@/lib/blog'
import { isFinancialServices, matchesIndustry, postHref } from '@/lib/blog-taxonomy'
import { CrossCapabilities, JsonLd, ORGANIZATION_REF, breadcrumbSchema } from '@/components/distribution/kit'
import {
  BlogHero,
  BrowseByDistribution,
  BrowseByIndustry,
  DiscoveryFeature,
  FeaturedSection,
  IndustryIntelligence,
  SeriesSection,
  TopicIndex,
  VideoGuides,
} from '@/components/blog/hub-sections'
import { BlogLibrary } from '@/components/blog/blog-library'
import { Newsletter } from '@/components/blog/newsletter'

const DESCRIPTION =
  'Research, video guides and analysis on Modern Distribution, AEO and AI Search, paid media and direct outreach for wealth management, financial advisors, commercial insurance and B2B firms.'

export const metadata: Metadata = {
  title: { absolute: 'Modern Distribution Intelligence | Soinix Blog' },
  description: DESCRIPTION,
  alternates: { canonical: '/blog' },
  openGraph: { images: ['/opengraph-image'], title: 'Modern Distribution Intelligence | Soinix', description: DESCRIPTION, url: `${SITE.url}/blog`, type: 'website' },
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()
  const published = new Set(posts.map((p) => p.slug))
  const featured = posts.find((p) => p.featured) ?? posts[0]
  const videos = posts.filter((p) => p.contentType === 'video-guide').slice(0, 3)
  const discovery = posts.filter((p) => p.distribution === 'organic').slice(0, 3)
  const financial = posts.filter(isFinancialServices).slice(0, 3)
  const b2b = posts.filter((p) => matchesIndustry(p, 'b2b')).slice(0, 3)

  return (
    <main>
      <BlogHero total={posts.length} />
      {featured ? <FeaturedSection post={featured} /> : null}
      <BrowseByDistribution posts={posts} />
      <BrowseByIndustry posts={posts} />
      {videos.length ? <VideoGuides posts={videos} /> : null}
      <DiscoveryFeature posts={discovery} published={published} />
      {financial.length ? (
        <IndustryIntelligence
          id="financial"
          label="Financial Services"
          title="Financial services intelligence."
          body="Distribution analysis for wealth management firms, RIAs, financial advisors and commercial insurance agencies."
          posts={financial}
          filter={{ industry: 'wealth-management' }}
        />
      ) : null}
      {b2b.length ? (
        <IndustryIntelligence
          id="b2b"
          label="B2B"
          title="B2B intelligence."
          body="Market access for relationship-driven, complex-sale firms across real estate, manufacturing, technology and professional services."
          posts={b2b}
          filter={{ industry: 'b2b' }}
        />
      ) : null}
      <Suspense fallback={<div id="library" className="surface-white min-h-[40vh]" />}>
        <BlogLibrary posts={posts} />
      </Suspense>
      <SeriesSection published={published} />
      <TopicIndex posts={posts} />
      <Newsletter />
      <CrossCapabilities
        title="Research that maps to how we build."
        body="Every entry belongs to one of the three distribution paths we design and operate for financial services and B2B firms."
      />
      <JsonLd
        data={[
          breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            '@id': `${SITE.url}/blog#blog`,
            name: 'Modern Distribution Intelligence',
            description: DESCRIPTION,
            url: `${SITE.url}/blog`,
            publisher: ORGANIZATION_REF,
            blogPost: posts.slice(0, 20).map((p) => ({
              '@type': 'BlogPosting',
              headline: p.title,
              url: `${SITE.url}${postHref(p.slug)}`,
              datePublished: p.date,
              ...(p.updated ? { dateModified: p.updated } : {}),
            })),
          },
        ]}
      />
    </main>
  )
}
