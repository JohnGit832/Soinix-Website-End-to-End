import type { Metadata } from 'next'
import { SITE } from '@/lib/site'
import { getPublishedResources } from '@/lib/resources'
import { RESOURCE_CATEGORIES, RESOURCES_PATH } from '@/lib/resources-taxonomy'
import { DistCta, JsonLd, ORGANIZATION_REF, breadcrumbSchema } from '@/components/distribution/kit'
import { ResourceLibrary } from '@/components/resources/resource-library'
import Link from 'next/link'

const SCHEMA_NAME = 'Free AI Resources: Guides & Toolkits for AI Agents'
const TITLE = `${SCHEMA_NAME} | Soinix`
const DESCRIPTION =
  'Explore free guides, toolkits and checklists for founders, developers and growth teams using Claude and AI agents to automate everyday workflows.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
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
      name: SCHEMA_NAME,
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
