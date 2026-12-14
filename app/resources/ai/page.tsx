import type { Metadata } from 'next'
import { SITE } from '@/lib/site'
import { getPublishedResources } from '@/lib/resources'
import { RESOURCE_CATEGORIES, RESOURCES_PATH } from '@/lib/resources-taxonomy'
import { DistCta, JsonLd, ORGANIZATION_REF, breadcrumbSchema } from '@/components/distribution/kit'
import { ResourceLibrary } from '@/components/resources/resource-library'
import { ResourceCover } from '@/components/resources/resource-cover'
import Link from 'next/link'

const TITLE = 'Free AI Resources: Guides and Toolkits for AI Agents'
const DESCRIPTION =
  'Free guides, toolkits and checklists from Soinix for founders, developers and growth teams working with Claude, AI agents and automation.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Soinix` },
  description: DESCRIPTION,
  alternates: { canonical: RESOURCES_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE.url}${RESOURCES_PATH}`,
    images: [{ url: '/opengraph-image' }],
  },
}

export default async function ResourcesHubPage() {
  const resources = await getPublishedResources()
  const featured = resources.find((r) => r.featured) ?? resources[0]
  const url = `${SITE.url}${RESOURCES_PATH}`

  const schema = [
    breadcrumbSchema([
      { label: 'Home', href: '/' },
      { label: 'Free AI resources', href: RESOURCES_PATH },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#library`,
      name: TITLE,
      description: DESCRIPTION,
      url,
      publisher: ORGANIZATION_REF,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: resources.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}${r.href}`, name: r.title })),
      },
    },
  ]

  return (
    <main>
      <header className="surface-cream relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <div className="container-site relative flex max-w-4xl flex-col gap-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-background/60">Resource library / Free</p>
          <h1 className="text-hero text-balance font-medium text-background">Free AI resources for teams putting agents to work</h1>
          <p className="text-lede max-w-2xl text-pretty text-background/75">
            Practical guides, toolkits and checklists on Claude, AI agents and automation. Read every one in full on the page, or take the PDF with you.
          </p>
          <ul className="flex flex-wrap gap-2 pt-2" aria-label="Topics">
            {Object.entries(RESOURCE_CATEGORIES).map(([slug, label]) => (
              <li key={slug}>
                <Link
                  href={`${RESOURCES_PATH}?category=${slug}#library`}
                  className="inline-flex min-h-9 items-center rounded-full border border-background/25 px-3.5 text-[13.5px] text-background/80 transition-colors hover:border-background hover:text-background"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {featured ? (
        <section aria-labelledby="featured-heading" className="surface-teal relative overflow-hidden py-16 md:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
          <div className="container-site relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Featured resource</p>
              <h2 id="featured-heading" className="text-display text-balance font-medium text-background">{featured.title}</h2>
              <p className="max-w-xl text-pretty text-[17px] leading-relaxed text-background/80">{featured.description}</p>
              <Link
                href={featured.href}
                className="inline-flex min-h-12 w-fit items-center rounded-[4px] bg-signal px-5 text-[15px] font-medium text-ink transition-opacity hover:opacity-90"
              >
                Read the free guide
              </Link>
            </div>
            <div className="mx-auto w-full max-w-[360px] lg:col-span-4 lg:col-start-9">
              <ResourceCover resource={featured} size="hero" className="bg-[#004a42]" />
            </div>
          </div>
        </section>
      ) : null}

      <ResourceLibrary resources={resources} />

      <DistCta
        eyebrow="Beyond the guides"
        title="Ready to put AI agents to work on growth?"
        body="Soinix builds and runs AI-powered distribution systems. Tell us where you want to grow."
      />
      <JsonLd data={schema} />
    </main>
  )
}
