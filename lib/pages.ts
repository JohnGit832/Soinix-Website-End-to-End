import { NAV, type NavLink } from './site'

export type PlannedPage = {
  href: string
  title: string
  description: string
  /** Metadata-only description (meta, Open Graph, Twitter). The visible page copy keeps using `description`. */
  seoDescription?: string
  section: string
}

/** Routes with their own page.tsx. The catch-all must never generate these. */
export const DEDICATED_ROUTES = new Set([
  '/paid-distribution',
  '/direct-distribution',
  '/organic-distribution',
  '/financial-services',
  '/financial-services/wealth-management',
  '/financial-services/financial-advisors',
  '/insurance-agencies',
  '/b2b',
  '/commercial-real-estate',
  '/about',
  '/contact',
])

/** Routes with their own page.tsx that are deliberately kept out of the sitemap's DEDICATED_ROUTES list. */
export const STANDALONE_ROUTES = new Set(['/privacy'])

const EXTRA_PAGES: PlannedPage[] = [
  {
    href: '/financial-services',
    title: 'Financial Services',
    description: 'Modern distribution for relationship-led financial services firms.',
    section: 'Industries',
  },
  {
    href: '/resources',
    title: 'Resources',
    description: 'Research, frameworks and tools on paid, direct and organic distribution.',
    seoDescription:
      'We’re building a collection of research, frameworks and practical tools on paid, direct and organic distribution for financial services and B2B firms.',
    section: 'Resources',
  },
  {
    href: '/privacy',
    title: 'Privacy',
    description: 'How we handle information shared with us.',
    section: 'Legal',
  },
  {
    href: '/terms',
    title: 'Terms',
    description: 'The terms that govern use of this website.',
    seoDescription:
      'We’re preparing the terms of use for the Soinix Growth Technologies website. We’ll publish them here once they’re ready for visitors to review.',
    section: 'Legal',
  },
]

function collect(): PlannedPage[] {
  const map = new Map<string, PlannedPage>()
  const add = (link: NavLink, section: string) => {
    if (link.href.includes('#') || map.has(link.href)) return
    map.set(link.href, {
      href: link.href,
      title: link.title,
      description: link.description,
      seoDescription: link.seoDescription,
      section,
    })
  }
  for (const menu of NAV) {
    for (const group of menu.groups) {
      for (const link of group.links) add(link, menu.label)
    }
  }
  for (const page of EXTRA_PAGES) map.set(page.href, page)
  map.delete('/book')
  return [...map.values()]
}

export const PLANNED_PAGES = collect()

/** Planned pages without a dedicated route render a thin placeholder: crawlable links, but noindex and out of the sitemap. */
export const PLACEHOLDER_PAGES = PLANNED_PAGES.filter((page) => !DEDICATED_ROUTES.has(page.href))

export function findPlannedPage(slug: string[]) {
  const href = `/${slug.join('/')}`
  return PLANNED_PAGES.find((page) => page.href === href)
}
