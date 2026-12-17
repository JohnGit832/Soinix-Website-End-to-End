import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { SITE } from '@/lib/site'
import {
  findResourceByAlias,
  getPublishedResource,
  getPublishedResourceEntries,
  getRelatedResources,
  absolutePublicAssetUrl,
  getResourceSummary,
  publicAssetHref,
  resourceToc,
} from '@/lib/resources'
import { RESOURCE_AUDIENCES, RESOURCE_CATEGORIES, RESOURCES_PATH } from '@/lib/resources-taxonomy'
import { ArrowUpRight, Clock, FolderGit2 } from 'lucide-react'
import { DistCta, JsonLd, ORGANIZATION_REF, breadcrumbSchema } from '@/components/distribution/kit'
import { ReadingProgress, ShareLink, TableOfContents } from '@/components/blog/article-client'
import { ArticleFaq, KeyTakeaways } from '@/components/blog/article-parts'
import { ResourceBlocks } from '@/components/resources/resource-blocks'
import { DownloadButton, EmailDelivery } from '@/components/resources/resource-client'
import { ResourceCover } from '@/components/resources/resource-cover'
import { ResourceCard } from '@/components/resources/resource-card'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  const entries = await getPublishedResourceEntries()
  return entries.flatMap((e) => [{ slug: e.slug }, ...e.data.aliases.map((slug) => ({ slug }))])
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await getPublishedResource((await params).slug)
  if (!entry) return {}
  const d = entry.data
  const path = `${RESOURCES_PATH}/${entry.slug}`
  const image = d.ogImage ?? d.image ?? d.previews[0]?.src
  return {
    title: { absolute: d.seoTitle ?? `${d.title} | Soinix` },
    description: d.description ?? d.standfirst,
    alternates: { canonical: d.canonical ?? path },
    ...(d.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: 'article',
      title: d.title,
      description: d.description ?? d.standfirst,
      url: `${SITE.url}${path}`,
      publishedTime: d.date,
      modifiedTime: d.updated ?? d.date,
      images: [{ url: image ?? '/opengraph-image' }],
    },
    twitter: { card: 'summary_large_image', title: d.title, description: d.description ?? d.standfirst },
  }
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params
  const entry = await getPublishedResource(slug)
  if (!entry) {
    const target = await findResourceByAlias(slug)
    if (target) permanentRedirect(`${RESOURCES_PATH}/${target.slug}`)
    notFound()
  }

  const d = entry.data
  const summary = getResourceSummary(entry)
  const related = await getRelatedResources(entry)
  const primary = d.assets[0]
  const primaryHref = primary ? publicAssetHref(primary) : null
  const primaryUrl = primary ? absolutePublicAssetUrl(primary) : null
  const path = `${RESOURCES_PATH}/${entry.slug}`
  const url = `${SITE.url}${path}`
  const tocItems = resourceToc(entry)
  const instructionsId = tocItems[0]?.id ?? 'article-content'
  const toc = [
    ...tocItems.map((t) => ({ id: t.id, title: t.label })),
    ...(d.faqs.length ? [{ id: 'faq', title: 'Frequently asked questions' }] : []),
  ]

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Free AI resources', href: RESOURCES_PATH },
    { label: d.title, href: path },
  ]

  const schema: (object | null)[] = [
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      '@id': `${url}#resource`,
      name: d.title,
      headline: d.title,
      description: d.description ?? d.standfirst,
      url,
      mainEntityOfPage: url,
      datePublished: d.date,
      dateModified: d.updated ?? d.date,
      author: ORGANIZATION_REF,
      publisher: ORGANIZATION_REF,
      learningResourceType: summary.resourceType,
      educationalLevel: d.level,
      isAccessibleForFree: true,
      inLanguage: 'en',
      keywords: (d.tags ?? []).join(', '),
      about: d.categories.map((c) => ({ '@type': 'Thing', name: RESOURCE_CATEGORIES[c] })),
      ...(d.audiences.length ? { audience: d.audiences.map((a) => ({ '@type': 'Audience', audienceType: RESOURCE_AUDIENCES[a] })) } : {}),
      ...(d.previews[0] ? { image: `${SITE.url}${d.previews[0].src}` } : {}),
      ...(primary
        ? {
            encoding: {
              '@type': 'MediaObject',
              encodingFormat: primary.format === 'PDF' ? 'application/pdf' : primary.format,
              name: primary.title,
              ...(primaryUrl ? { contentUrl: primaryUrl } : {}),
            },
          }
        : {}),
      isPartOf: { '@id': `${SITE.url}${RESOURCES_PATH}#library` },
    },
  ]
  if (d.faqs.length) {
    schema.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }

  return (
    <main>
      <ReadingProgress />
      <article id="article-body">
        <header className="surface-cream relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
          <div className="container-site relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-7 lg:col-span-7">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-background/55">
                  <li><Link href="/" className="hover:text-background">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href={RESOURCES_PATH} className="hover:text-background">Free AI resources</Link></li>
                </ol>
              </nav>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-background">
                {d.label ?? RESOURCE_CATEGORIES[d.categories[0]] ?? 'Free resource'}
              </p>
              <h1 className="flex flex-col gap-4">
                <span className="text-[20px] font-medium tracking-tight text-background/70 md:text-[22px]">{d.title}</span>
                <span className="text-hero text-balance font-medium text-background">{d.headline ?? d.title}</span>
              </h1>
              <div className="flex max-w-2xl flex-col gap-4">
                {d.standfirst.split(/\n\s*\n/).map((para) => (
                  <p key={para} className="text-lede text-pretty text-background/75">{para.trim()}</p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                {primaryHref && primary ? (
                  <DownloadButton
                    resource={entry.slug}
                    asset={primary.id}
                    href={primaryHref}
                    label={primary.ctaLabel}
                    downloadName={primary.downloadName}
                    variant="light"
                  />
                ) : null}
                <a
                  href={`#${instructionsId}`}
                  className="inline-flex min-h-12 items-center px-1 text-[15px] font-medium text-background underline decoration-background/30 underline-offset-4 hover:decoration-background"
                >
                  {d.readCtaLabel ?? 'Read the Setup Instructions'}
                </a>
              </div>
              {d.repo ? (
                <a
                  href={d.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2.5 rounded-[3px] border border-background/25 px-4 py-2.5 text-[14.5px] font-medium text-background transition-colors hover:border-background/60"
                >
                  <FolderGit2 aria-hidden="true" className="size-4" />
                  <span>
                    <span className="sr-only">Original GitHub repository: </span>
                    {d.repoLabel ?? d.repo.replace(/^https:\/\/github\.com\//, '')}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-60" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-background/60">
                <Clock aria-hidden="true" className="size-3.5" />
                {summary.readingMinutes} min read
                {primary ? <span aria-hidden="true">/</span> : null}
                {primary ? [primary.format, primary.pages ? `${primary.pages} pages` : null, primary.size].filter(Boolean).join(' / ') : null}
              </p>
            </div>
            <div className="mx-auto w-full max-w-[380px] lg:col-span-4 lg:col-start-9">
              {d.previews[0] ? (
                <Image
                  src={d.previews[0].src}
                  alt={d.previews[0].alt}
                  width={560}
                  height={800}
                  priority
                  className="h-auto w-full rounded-[4px] shadow-[0_30px_60px_-30px_rgba(0,74,66,0.55)]"
                />
              ) : (
                <ResourceCover resource={summary} size="hero" />
              )}
            </div>
          </div>
        </header>

        <div className="surface-white py-14 md:py-20">
          <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="flex flex-col gap-8 lg:sticky lg:top-28">
                {toc.length ? <TableOfContents items={toc} /> : null}
                <ShareLink title={d.title} />
              </div>
            </aside>

            <div id="article-content" className="flex min-w-0 max-w-[760px] scroll-mt-28 flex-col gap-14 lg:col-span-8 lg:col-start-5">
              {entry.body.trim() ? <Content markdown={entry.body} className="article-prose text-[18px]" /> : null}
              {d.keyTakeaways.length ? <KeyTakeaways items={d.keyTakeaways} /> : null}

              {d.previews.length > 1 ? (
                <section aria-labelledby="inside-heading" className="flex flex-col gap-5">
                  <h2 id="inside-heading" className="text-[28px] font-medium tracking-tight text-background">{"What's inside"}</h2>
                  <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {d.previews.map((p) => (
                      <li key={p.src}>
                        <Image src={p.src} alt={p.alt} width={280} height={400} className="h-auto w-full rounded-[3px] border border-background/15" />
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <ResourceBlocks blocks={d.blocks} resource={entry.slug} title={summary.shortTitle} assets={d.assets} />

              {d.faqs.length ? <ArticleFaq items={d.faqs} /> : null}

              {d.closing ? <Content markdown={d.closing} className="article-prose text-[18px]" /> : null}

              {d.closingDownload && primaryHref && primary ? (
                <div className="-mt-6">
                  <DownloadButton
                    resource={entry.slug}
                    asset={primary.id}
                    href={primaryHref}
                    label={primary.ctaLabel}
                    downloadName={primary.downloadName}
                  />
                </div>
              ) : null}

              {primary?.emailDelivery && primaryHref ? (
                <section
                  id="get-the-guide"
                  aria-labelledby="inbox-heading"
                  className="surface-teal flex scroll-mt-28 flex-col gap-5 rounded-[4px] p-6 md:p-8"
                >
                  <div className="flex flex-col gap-2">
                    <h2 id="inbox-heading" className="text-[22px] font-medium tracking-tight text-background">Want a copy in your inbox?</h2>
                    <p className="text-pretty text-[15.5px] leading-relaxed text-background/75">
                      {"We'll send you the complete guide so you can come back to it whenever you need it."}
                    </p>
                  </div>
                  <EmailDelivery resource={entry.slug} asset={primary.id} />
                </section>
              ) : null}

              {d.disclaimer ? (
                <aside aria-label="Disclaimer" className="border-t border-background/20 pt-6">
                  <Content markdown={d.disclaimer} className="article-prose text-[13.5px] text-background/60" />
                </aside>
              ) : null}
            </div>
          </div>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="related-resources" className="surface-cream py-16 md:py-24">
          <div className="container-site flex flex-col gap-10">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-resources" className="text-display font-medium text-background">More free resources</h2>
              <Link href={RESOURCES_PATH} className="font-mono text-[11px] uppercase tracking-[0.14em] text-background hover:underline">View all</Link>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <ResourceCard key={r.slug} resource={r} />)}
            </div>
          </div>
        </section>
      ) : null}

      <DistCta
        eyebrow="Put AI to work"
        title="Want AI agents working on your growth, not just your desktop?"
        body="Soinix designs and runs AI-powered distribution systems for growth teams. Tell us what you are building."
      />
      <JsonLd data={schema} />
    </main>
  )
}
