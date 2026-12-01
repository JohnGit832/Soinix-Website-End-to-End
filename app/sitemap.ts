import type { MetadataRoute } from 'next'
import { PLANNED_PAGES } from '@/lib/pages'
import { SITE } from '@/lib/site'
import { getPosts } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...new Set(['/', '/book', '/blog', ...PLANNED_PAGES.map((page) => page.href)])]
  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE.url}${route === '/' ? '' : route}`,
    changeFrequency: route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
  const posts: MetadataRoute.Sitemap = getPosts()
    .filter((post) => post.index !== false)
    .map((post) => ({
      url: `${SITE.url}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))
  return [...pages, ...posts]
}
