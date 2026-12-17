import type { MetadataRoute } from 'next'
import { DEDICATED_ROUTES } from '@/lib/pages'
import { SITE } from '@/lib/site'
import { getPublishedEntries } from '@/lib/blog'
import { getPublishedResourceEntries } from '@/lib/resources'
import { RESOURCES_PATH } from '@/lib/resources-taxonomy'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ['/', '/book', '/blog', '/privacy', ...DEDICATED_ROUTES]
  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE.url}${route === '/' ? '' : route}`,
    changeFrequency: route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
  const entries = await getPublishedEntries()
  const posts: MetadataRoute.Sitemap = entries
    .filter((e) => !e.data.noindex && !e.data.canonical)
    .map((e) => ({
      url: `${SITE.url}/blog/${e.slug}`,
      lastModified: new Date(e.data.updated ?? e.data.date ?? Date.now()),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))
  const resourceEntries = await getPublishedResourceEntries()
  const resources: MetadataRoute.Sitemap = [
    { url: `${SITE.url}${RESOURCES_PATH}`, changeFrequency: 'weekly', priority: 0.7 },
    ...resourceEntries
      .filter((e) => !e.data.noindex && !e.data.canonical)
      .map((e) => ({
        url: `${SITE.url}${RESOURCES_PATH}/${e.slug}`,
        lastModified: new Date(e.data.updated ?? e.data.date ?? Date.now()),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
  ]
  return [...pages, ...posts, ...resources]
}
