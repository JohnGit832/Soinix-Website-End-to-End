import type { MetadataRoute } from 'next'
import { PLANNED_PAGES } from '@/lib/pages'
import { SITE } from '@/lib/site'
import { getPublishedEntries } from '@/lib/blog'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [...new Set(['/', '/book', '/blog', ...PLANNED_PAGES.map((page) => page.href)])]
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
  return [...pages, ...posts]
}
