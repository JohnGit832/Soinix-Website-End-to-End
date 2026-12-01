import type { Metadata } from 'next'
import { SITE } from '@/lib/site'
import { getFeaturedPost, getPosts } from '@/lib/blog'
import { CrossCapabilities, JsonLd, ORGANIZATION_REF, breadcrumbSchema } from '@/components/distribution/kit'
import { BlogHero, FeaturedArticle, IndustryInsights } from '@/components/blog/hub-sections'
import { ArticleIndex } from '@/components/blog/article-index'
import { Newsletter } from '@/components/blog/newsletter'

const TITLE = 'Blog | Modern Distribution, AEO & Client Acquisition | Soinix'
const DESCRIPTION =
  'Analysis on modern distribution, AEO, AI search, SEO, paid and direct distribution, financial-services growth and B2B client acquisition.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/blog' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/blog', type: 'website' },
}

export default function BlogPage() {
  const posts = getPosts()
  const featured = getFeaturedPost()
  const rest = featured ? posts.filter((post) => post.slug !== featured.slug) : posts

  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': `${SITE.url}/blog#blog`,
          name: 'Soinix Blog',
          description: DESCRIPTION,
          url: `${SITE.url}/blog`,
          publisher: ORGANIZATION_REF,
          blogPost: posts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `${SITE.url}/blog/${post.slug}`,
            datePublished: post.publishedAt,
          })),
        }}
      />
      <BlogHero />
      {featured ? <FeaturedArticle post={featured} /> : null}
      <ArticleIndex posts={rest} hasPublished={posts.length > 0} />
      <CrossCapabilities
        title="Explore by distribution."
        body="Our writing maps to the three paths into a market. Each one is a full capability."
      />
      <IndustryInsights posts={posts} />
      <Newsletter />
    </main>
  )
}
