import type {
  RESOURCE_AUDIENCE_SLUGS,
  RESOURCE_CATEGORY_SLUGS,
  RESOURCE_LEVEL_SLUGS,
  RESOURCE_TYPE_SLUGS,
} from '@/v0-cms.config'

export type ResourceTypeSlug = (typeof RESOURCE_TYPE_SLUGS)[number]
export type ResourceCategorySlug = (typeof RESOURCE_CATEGORY_SLUGS)[number]
export type ResourceAudienceSlug = (typeof RESOURCE_AUDIENCE_SLUGS)[number]
export type ResourceLevelSlug = (typeof RESOURCE_LEVEL_SLUGS)[number]

export const RESOURCES_PATH = '/resources/ai'

export const RESOURCE_TYPES: Record<ResourceTypeSlug, string> = {
  guide: 'Guide',
  playbook: 'Playbook',
  toolkit: 'Toolkit',
  template: 'Template',
  checklist: 'Checklist',
  framework: 'Framework',
  report: 'Report',
  'prompt-library': 'Prompt library',
  worksheet: 'Worksheet',
  tutorial: 'Tutorial',
  video: 'Video',
  'case-study': 'Case study',
}

export const RESOURCE_CATEGORIES: Record<ResourceCategorySlug, string> = {
  'ai-agents': 'AI agents',
  claude: 'Claude',
  'ai-coding': 'AI coding',
  'ai-research': 'AI research',
  'ai-security': 'AI security',
  automation: 'Automation',
  'content-creation': 'Content creation',
  'growth-distribution': 'Growth and distribution',
  marketing: 'Marketing',
}

export const RESOURCE_AUDIENCES: Record<ResourceAudienceSlug, string> = {
  founders: 'Founders',
  developers: 'Developers',
  marketers: 'Marketers',
  operators: 'Operators',
  agencies: 'Agencies',
  'growth-teams': 'Growth teams',
}

export const RESOURCE_LEVELS: Record<ResourceLevelSlug, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

/** Serializable card data shared by the server pages and the client library. */
export type ResourceSummary = {
  slug: string
  href: string
  title: string
  shortTitle: string
  description: string
  date: string
  updated?: string
  resourceType: ResourceTypeSlug
  categories: ResourceCategorySlug[]
  audiences: ResourceAudienceSlug[]
  level: ResourceLevelSlug
  tags: string[]
  series?: string
  coverItems: string[]
  image?: string
  imageAlt?: string
  featured: boolean
  readingMinutes: number
  format?: string
  pages?: number
  downloadable: boolean
}

export function resourceHref(slug: string) {
  return `${RESOURCES_PATH}/${slug}`
}

/** Title before the first colon, for covers and compact cards. */
export function shortTitle(title: string) {
  return title.split(':')[0].trim()
}
