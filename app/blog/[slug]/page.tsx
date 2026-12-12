import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { SITE } from '@/lib/site'
import {
  getAuthor,
  getPostSummary,
  getPublishedEntries,
  getPublishedEntry,
  getRelatedPosts,
  isoDuration,
  resolveVideo,
  splitBody,
} from '@/lib/blog'
import { DISTRIBUTIONS, formatPostDate, postIndustries, timeLabel } from '@/lib/blog-taxonomy'
import { DistCta, JsonLd, ORGANIZATION_REF, breadcrumbSchema } from '@/components/distribution/kit'
import { PostLabels } from '@/components/blog/article-card'
import { LeadMagnet, ReadingProgress, ShareLink, TableOfContents, VideoEmbed } from '@/components/blog/article-client'
import {
  ArticleFaq,
  AuthorCard,
  CapabilityCta,
  KeyTakeaways,
  QueryExamples,
  RelatedIntelligence,
  RelatedPaths,
  Sources,
  StateFramework,
  Transcript,
} from '@/components/blog/article-parts'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const entries = await getPublishedEntries()
  return entries.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await getPublishedEntry((await params).slug)
  if (!entry) return {}
  const d = entry.data
  const url = `/blog/${entry.slug}`
  const image = d.ogImage ?? d.image
  return {
    title: d.seoTitle ?? `${d.title} | Soinix`,
    description: d.description ?? d.standfirst,
    alternates: { canonical: d.canonical ?? url },
    robots: d.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'article',
      title: d.title,
      description: d.description ?? d.standfirst,
      url: `${SITE.url}${url}`,
      publishedTime: d.date,
      modifiedTime: d.updated ?? d.date,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: d.title, description: d.description ?? d.standfirst },
  }
}

export default async function ArticlePage({ params }: Props) {
  const entry = await getPublishedEntry((await params).slug)
  if (!entry) notFound()

  const d = entry.data
  const [summary, author, related] = await Promise.all([getPostSummary(entry), getAuthor(d.author), getRelatedPosts(entry)])
  const blocks = splitBody(entry.body)
  const toc = [
    ...blocks.flatMap((b) => (b.type === 'section' && b.title ? [{ id: b.id, title: b.title }] : [])),
    ...(d.faqs.length ? [{ id: 'faq', title: 'Frequently asked questions' }] : []),
  ]
  const video = resolveVideo(d.videoUrl, d.videoThumbnail)
  const distribution = DISTRIBUTIONS[d.distribution]
  const ctaDistribution = d.ctaType ?? d.distribution
  const url = `${SITE.url}/blog/${entry.slug}`
  const placed = new Set(blocks.flatMap((b) => (b.type === 'marker' ? [b.name] : [])))

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: d.title, href: `/blog/${entry.slug}` },
  ]

  const renderMarker = (name: 'queries' | 'state-framework' | 'capability-cta') => {
    if (name === 'queries' && d.queries.length) return <QueryExamples queries={d.queries} />
    if (name === 'state-framework' && d.stateFramework) return <StateFramework states={d.stateFramework} />
    if (name === 'capability-cta') return <CapabilityCta distribution={ctaDistribution} />
    return null
  }

  const authorNode = author
    ? { '@type': 'Person', name: author.data.name, ...(author.data.url ? { url: author.data.url } : {}), ...(author.data.linkedin ? { sameAs: [author.data.linkedin] } : {}) }
    : ORGANIZATION_REF

  const schema: object[] = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: d.title,
      description: d.description ?? d.standfirst,
      url,
      mainEntityOfPage: url,
      datePublished: d.date,
      dateModified: d.updated ?? d.date,
      author: authorNode,
      publisher: ORGANIZATION_REF,
      articleSection: distribution.label,
      keywords: summary.topics.join(', '),
      ...(d.ogImage ?? d.image ? { image: d.ogImage ?? d.image } : {}),
      isPartOf: { '@id': `${SITE.url}/blog#blog` },
    },
  ]
  if (d.faqs.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  if (video && video.thumbnail && d.videoUploadDate && d.videoDuration) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: d.title,
      description: d.description ?? d.standfirst,
      thumbnailUrl: video.thumbnail.startsWith('http') ? video.thumbnail : `${SITE.url}${video.thumbnail}`,
      uploadDate: d.videoUploadDate,
      duration: isoDuration(d.videoDuration),
      ...(video.kind === 'youtube' ? { embedUrl: `https://www.youtube.com/embed/${video.id}` } : {}),
      ...(video.kind === 'file' ? { contentUrl: video.src } : {}),
      ...(d.transcript ? { transcript: d.transcript.slice(0, 5000) } : {}),
    })
  }

  return (
    <main>
      <ReadingProgress />
      <article id="article-body">
        <header className="surface-cream relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
          <div className="container-site relative flex max-w-5xl flex-col gap-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-background/55">
                <li><Link href="/" className="hover:text-background">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/blog" className="hover:text-background">Blog</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={`/blog?distribution=${d.distribution}#library`} className="hover:text-background">{distribution.short}</Link></li>
              </ol>
            </nav>
            <PostLabels post={summary} />
            <h1 className="text-hero text-balance font-medium text-background">{d.title}</h1>
            <p className="text-lede max-w-3xl text-pretty text-background/75">{d.standfirst}</p>
            <div className="flex flex-col gap-6 border-t border-background/20 pt-6 md:flex-row md:items-center md:justify-between">
              <dl className="flex flex-wrap gap-x-10 gap-y-4">
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/50">By</dt>
                  <dd className="text-[15px] text-background">{author?.data.name ?? SITE.name}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/50">Published</dt>
                  <dd className="text-[15px] text-background"><time dateTime={d.date}>{formatPostDate(d.date ?? '')}</time></dd>
                </div>
                {d.updated ? (
                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/50">Updated</dt>
                    <dd className="text-[15px] text-background"><time dateTime={d.updated}>{formatPostDate(d.updated)}</time></dd>
                  </div>
                ) : null}
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/50">Format</dt>
                  <dd className="text-[15px] text-background">{timeLabel(summary)}</dd>
                </div>
              </dl>
              <ShareLink title={d.title} />
            </div>
          </div>
        </header>

        <div className="surface-white py-14 md:py-20">
          <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="flex flex-col gap-8 lg:sticky lg:top-28">
                {toc.length ? <TableOfContents items={toc} /> : null}
              </div>
            </aside>

            <div className="flex min-w-0 max-w-[720px] flex-col gap-12 lg:col-span-8 lg:col-start-5">
              {d.keyTakeaways.length ? <KeyTakeaways items={d.keyTakeaways} /> : null}
              {video ? (
                <section aria-label="Video guide" className="flex flex-col gap-3">
                  <VideoEmbed source={video} title={d.title} duration={d.videoDuration} />
                  {d.transcript ? (
                    <a href="#transcript" className="self-start font-mono text-[11px] uppercase tracking-[0.14em] text-background/60 hover:text-background">
                      Read the transcript
                    </a>
                  ) : null}
                </section>
              ) : null}

              {blocks.map((b, i) =>
                b.type === 'marker' ? (
                  <div key={`m-${i}`}>{renderMarker(b.name)}</div>
                ) : b.type === 'section' && b.title ? (
                  <section key={b.id} id={b.id} aria-labelledby={`${b.id}-h`} className="flex scroll-mt-24 flex-col gap-5">
                    <h2 id={`${b.id}-h`} className="text-pretty text-[28px] font-medium leading-tight tracking-tight text-background md:text-[32px]">{b.title}</h2>
                    {b.markdown ? <Content markdown={b.markdown} className="article-prose" /> : null}
                  </section>
                ) : (
                  <Content key={`c-${i}`} markdown={b.markdown} className="article-prose" />
                ),
              )}

              {!placed.has('queries') && d.queries.length ? <QueryExamples queries={d.queries} /> : null}
              {!placed.has('state-framework') && d.stateFramework ? <StateFramework states={d.stateFramework} /> : null}
              {!placed.has('capability-cta') ? <CapabilityCta distribution={ctaDistribution} /> : null}
              {d.transcript ? <Transcript markdown={d.transcript} /> : null}
              {d.faqs.length ? <ArticleFaq items={d.faqs} /> : null}
              {d.leadMagnet ? <LeadMagnet {...d.leadMagnet} /> : null}
              <RelatedPaths distribution={d.distribution} industries={postIndustries(summary)} />
              {d.sources.length ? <Sources items={d.sources} /> : null}
              {author ? <AuthorCard name={author.data.name} role={author.data.role} bio={author.data.bio} avatar={author.data.avatar} /> : null}
            </div>
          </div>
        </div>
      </article>

      {related.length ? <RelatedIntelligence posts={related} /> : null}
      <DistCta eyebrow={DISTRIBUTIONS[ctaDistribution].cta.eyebrow} title={DISTRIBUTIONS[ctaDistribution].cta.title} body={DISTRIBUTIONS[ctaDistribution].cta.body} />
      <JsonLd data={schema} />
    </main>
  )
}
