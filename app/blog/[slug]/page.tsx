import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CAPABILITIES, INDUSTRIES, SITE } from '@/lib/site'
import { formatDate, getCategory, getPost, getPosts, getRelatedPosts, readingMinutes } from '@/lib/blog'
import { DistCta, JsonLd, ORGANIZATION_REF, SectionLabel, SurfaceCrumbs, breadcrumbSchema } from '@/components/distribution/kit'
import { ArticleBody, TableOfContents } from '@/components/blog/article-body'
import { ArticleCard, UNDERLINE } from '@/components/blog/article-card'

export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const title = post.metaTitle ?? `${post.title} | Soinix`
  const url = `/blog/${post.slug}`
  return {
    title: { absolute: title },
    description: post.description,
    alternates: { canonical: url },
    authors: [{ name: post.author.name, url: post.author.url }],
    robots: post.index === false ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author.name],
      section: getCategory(post.category)?.title,
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const category = getCategory(post.category)
  const url = `${SITE.url}/blog/${post.slug}`
  const headings = post.body.flatMap((block) => (block.type === 'h2' ? [{ id: block.id, text: block.text }] : []))
  const capabilities = CAPABILITIES.filter((c) => post.capabilities.includes(c.slug))
  const industries = INDUSTRIES.filter((i) => post.industries.includes(i.href))
  const related = getRelatedPosts(post)
  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]

  return (
    <main>
      <JsonLd data={breadcrumbSchema([...crumbs.slice(0, 2), { label: post.title, href: `/blog/${post.slug}` }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt ?? post.publishedAt,
          articleSection: category?.title,
          author: { '@type': 'Person', name: post.author.name, ...(post.author.url ? { url: post.author.url } : {}) },
          publisher: ORGANIZATION_REF,
          isPartOf: { '@id': `${SITE.url}/blog#blog` },
        }}
      />

      <header className="surface-cream">
        <div className="container-site flex max-w-4xl flex-col gap-7 pb-14 pt-14 md:pt-20">
          <SurfaceCrumbs items={crumbs} />
          <Link
            href="/blog#latest"
            className="w-fit font-mono text-[11px] uppercase tracking-[0.18em] text-background/60 hover:text-background"
          >
            {category?.title}
          </Link>
          <h1 className="text-display-xl text-balance font-medium text-background">{post.title}</h1>
          <p className="text-pretty text-[20px] leading-relaxed text-background/75 md:text-[22px]">{post.standfirst}</p>
          <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-background/15 pt-6 text-[14px]">
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background/50">Author</dt>
              <dd className="text-background">
                {post.author.name}
                {post.author.role ? <span className="text-background/60">{`, ${post.author.role}`}</span> : null}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background/50">Published</dt>
              <dd className="text-background">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </dd>
            </div>
            {post.updatedAt && post.updatedAt !== post.publishedAt ? (
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background/50">Updated</dt>
                <dd className="text-background">
                  <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                </dd>
              </div>
            ) : null}
            <div className="flex flex-col gap-1">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-background/50">Reading time</dt>
              <dd className="text-background">{readingMinutes(post)} min</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="surface-white py-16 md:py-20">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          {headings.length >= 3 ? (
            <aside className="lg:col-span-3">
              <TableOfContents headings={headings} />
            </aside>
          ) : null}
          <div className={headings.length >= 3 ? 'lg:col-span-8 lg:col-start-5' : 'lg:col-span-8 lg:col-start-3'}>
            <ArticleBody blocks={post.body} />

            {post.references && post.references.length > 0 ? (
              <section aria-labelledby="references-heading" className="mt-16 flex flex-col gap-4 border-t border-background/15 pt-8">
                <h2 id="references-heading" className="font-mono text-[11px] uppercase tracking-[0.18em] text-background/55">
                  References
                </h2>
                <ol className="flex list-decimal flex-col gap-2 pl-5 text-[14.5px] text-background/75">
                  {post.references.map((ref) => (
                    <li key={ref.href}>
                      <a href={ref.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                        {ref.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {capabilities.length + industries.length > 0 ? (
              <nav aria-label="Related capabilities and industries" className="mt-16 grid grid-cols-1 gap-8 border-t border-background/15 pt-8 sm:grid-cols-2">
                {[
                  { label: 'Related Capabilities', links: capabilities.map((c) => ({ title: c.title, href: c.href })) },
                  { label: 'Related Industries', links: industries.map((i) => ({ title: i.title, href: i.href })) },
                ]
                  .filter((group) => group.links.length > 0)
                  .map((group) => (
                    <div key={group.label} className="flex flex-col gap-3">
                      <SectionLabel>{group.label}</SectionLabel>
                      <ul className="flex flex-col gap-2">
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="group text-[16px] font-medium text-background">
                              <span className={UNDERLINE}>{link.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </nav>
            ) : null}
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="surface-cream py-20">
          <div className="container-site flex flex-col gap-10">
            <h2 id="related-heading" className="text-display text-balance font-medium text-background">
              Related articles
            </h2>
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-3">
              {related.map((p, i) => (
                <ArticleCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <DistCta
        title="Want to apply this to your market?"
        body="Tell us who you serve and where you want to grow. We'll show you how we would approach it."
      />
    </main>
  )
}
