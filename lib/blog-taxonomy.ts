import type {
  CONTENT_TYPE_SLUGS,
  DISTRIBUTION_SLUGS,
  INDUSTRY_SLUGS,
  SERIES_SLUGS,
  TOPIC_SLUGS,
} from '@/v0-cms.config'

/* Client-safe taxonomy: labels, routing and grouping. Imports only types from the CMS config. */

export type DistributionSlug = (typeof DISTRIBUTION_SLUGS)[number]
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number]
export type TopicSlug = (typeof TOPIC_SLUGS)[number]
export type ContentTypeSlug = (typeof CONTENT_TYPE_SLUGS)[number]
export type SeriesSlug = (typeof SERIES_SLUGS)[number]

export type DistributionMeta = {
  label: string
  short: string
  capabilityHref: string
  role: string
  line: string
  topics: TopicSlug[]
  cta: { eyebrow: string; title: string; body: string }
}

export const DISTRIBUTIONS: Record<DistributionSlug, DistributionMeta> = {
  organic: {
    label: 'Organic Distribution',
    short: 'Organic',
    capabilityHref: '/organic-distribution',
    role: 'Discovery',
    line: 'How firms are found, understood and recommended across AI and search.',
    topics: ['aeo', 'ai-search', 'geo', 'seo', 'content-authority', 'digital-pr', 'organic-growth'],
    cta: {
      eyebrow: 'Organic Distribution',
      title: 'Want to understand how your firm appears in AI search?',
      body: 'We map how your firm is currently discovered, how competitors are framed, and what it would take to become a trusted answer.',
    },
  },
  paid: {
    label: 'Paid Distribution',
    short: 'Paid',
    capabilityHref: '/paid-distribution',
    role: 'Demand',
    line: 'How firms create demand and market presence at scale.',
    topics: ['meta-ads', 'youtube-ads', 'google-ads', 'paid-media', 'demand-generation', 'client-acquisition'],
    cta: {
      eyebrow: 'Paid Distribution',
      title: 'Want to see where paid distribution could create demand for your firm?',
      body: 'We look at your market, offer and economics to show where Meta, YouTube and Google can create qualified demand.',
    },
  },
  direct: {
    label: 'Direct Distribution',
    short: 'Direct',
    capabilityHref: '/direct-distribution',
    role: 'Access',
    line: 'How firms reach specific accounts, people and relationships.',
    topics: [
      'cold-email',
      'account-intelligence',
      'tam-mapping',
      'direct-outreach',
      'market-intelligence',
      'market-expansion',
      'coi-strategy',
      'liquidity-events',
    ],
    cta: {
      eyebrow: 'Direct Distribution',
      title: 'Want to identify the accounts and relationships most likely to matter?',
      body: 'We map your addressable market, surface the signals that matter, and design how your firm reaches them.',
    },
  },
}

export const DISTRIBUTION_ORDER: DistributionSlug[] = ['organic', 'paid', 'direct']

export type IndustryMeta = {
  label: string
  short: string
  group: 'financial-services' | 'b2b'
  /** Primary site industry page. Secondary sectors fall back to /b2b. */
  href: string
  primary: boolean
}

export const INDUSTRY_TAXONOMY: Record<IndustrySlug, IndustryMeta> = {
  'wealth-management': {
    label: 'Wealth Management & RIAs',
    short: 'Wealth Management',
    group: 'financial-services',
    href: '/financial-services/wealth-management',
    primary: true,
  },
  'financial-advisors': {
    label: 'Financial Advisors',
    short: 'Financial Advisors',
    group: 'financial-services',
    href: '/financial-services/financial-advisors',
    primary: true,
  },
  'commercial-insurance': {
    label: 'Commercial Insurance',
    short: 'Commercial Insurance',
    group: 'financial-services',
    href: '/insurance-agencies',
    primary: true,
  },
  b2b: { label: 'B2B', short: 'B2B', group: 'b2b', href: '/b2b', primary: true },
  'commercial-real-estate': { label: 'Commercial Real Estate', short: 'Commercial Real Estate', group: 'b2b', href: '/commercial-real-estate', primary: false },
  manufacturing: { label: 'Manufacturing', short: 'Manufacturing', group: 'b2b', href: '/b2b', primary: false },
  'saas-technology': { label: 'SaaS & Technology', short: 'SaaS & Technology', group: 'b2b', href: '/b2b', primary: false },
  'professional-services': { label: 'Professional Services', short: 'Professional Services', group: 'b2b', href: '/b2b', primary: false },
  healthcare: { label: 'Healthcare', short: 'Healthcare', group: 'b2b', href: '/b2b', primary: false },
  accounting: { label: 'Accounting', short: 'Accounting', group: 'b2b', href: '/b2b', primary: false },
  legal: { label: 'Legal', short: 'Legal', group: 'b2b', href: '/b2b', primary: false },
  'business-consulting': { label: 'Business Consulting', short: 'Business Consulting', group: 'b2b', href: '/b2b', primary: false },
  logistics: { label: 'Logistics', short: 'Logistics', group: 'b2b', href: '/b2b', primary: false },
  'other-b2b': { label: 'Other B2B', short: 'Other B2B', group: 'b2b', href: '/b2b', primary: false },
}

export const PRIMARY_INDUSTRIES = (Object.keys(INDUSTRY_TAXONOMY) as IndustrySlug[]).filter((s) => INDUSTRY_TAXONOMY[s].primary)
export const B2B_SECTORS = (Object.keys(INDUSTRY_TAXONOMY) as IndustrySlug[]).filter((s) => !INDUSTRY_TAXONOMY[s].primary)

export const INDUSTRY_DESCRIPTIONS: Partial<Record<IndustrySlug, string>> = {
  'wealth-management': 'Discovery, demand and direct access for independent RIAs and wealth management firms.',
  'financial-advisors': 'How individual advisors build a name with the client segments they want to serve.',
  'commercial-insurance': 'New commercial demand, account access and more value from the existing book.',
  b2b: 'Market access for relationship-driven, complex-sale B2B firms across sectors.',
}

export const TOPICS: Record<TopicSlug, string> = {
  aeo: 'AEO',
  'ai-search': 'AI Search',
  geo: 'GEO',
  seo: 'SEO',
  'content-authority': 'Content Authority',
  'digital-pr': 'Digital PR',
  'meta-ads': 'Meta Ads',
  'youtube-ads': 'YouTube Ads',
  'google-ads': 'Google Ads',
  'paid-media': 'Paid Media',
  'demand-generation': 'Demand Generation',
  'cold-email': 'Cold Email',
  'account-intelligence': 'Account Intelligence',
  'tam-mapping': 'TAM Mapping',
  'direct-outreach': 'Direct Outreach',
  'market-intelligence': 'Market Intelligence',
  'market-expansion': 'Market Expansion',
  'coi-strategy': 'COI Strategy',
  'liquidity-events': 'Liquidity Events',
  'organic-growth': 'Organic Growth',
  'client-acquisition': 'Client Acquisition',
}

export const CONTENT_TYPES: Record<ContentTypeSlug, string> = {
  'video-guide': 'Video Guide',
  article: 'Article',
  analysis: 'Analysis',
  playbook: 'Playbook',
  research: 'Research',
  'case-study': 'Case Study',
}

export type SeriesMeta = {
  title: string
  description: string
  distribution: DistributionSlug
  /** Editorial roadmap. An entry links once a published post with the same slug exists. */
  entries: { slug: string; title: string; industry: IndustrySlug }[]
}

export const SERIES: Record<SeriesSlug, SeriesMeta> = {
  'ai-search-by-industry': {
    title: 'AI Search by Industry',
    description: 'How firms in each market are discovered, compared and recommended inside AI answers, and what changes as AI systems interpret expertise.',
    distribution: 'organic',
    entries: [
      { slug: 'wealth-management-ai-search', title: 'How Wealth Management Firms Get Found in AI Search', industry: 'wealth-management' },
      { slug: 'financial-advisors-ai-search', title: 'How Financial Advisors Get Found in AI Search', industry: 'financial-advisors' },
      { slug: 'commercial-insurance-ai-search', title: 'How Commercial Insurance Agencies Get Found in AI Search', industry: 'commercial-insurance' },
      { slug: 'commercial-real-estate-ai-search', title: 'How Commercial Real Estate Firms Get Found in AI Search', industry: 'commercial-real-estate' },
      { slug: 'professional-services-ai-search', title: 'How Professional Services Firms Get Found in AI Search', industry: 'professional-services' },
      { slug: 'manufacturing-ai-search', title: 'How Manufacturers Get Found in AI Search', industry: 'manufacturing' },
    ],
  },
  'paid-distribution-by-industry': {
    title: 'Paid Distribution by Industry',
    description: 'Where Meta, YouTube and Google create qualified demand in each market, and where they do not.',
    distribution: 'paid',
    entries: [
      { slug: 'wealth-management-paid-distribution', title: 'Paid Distribution for Wealth Management Firms', industry: 'wealth-management' },
      { slug: 'financial-advisors-paid-distribution', title: 'Paid Distribution for Financial Advisors', industry: 'financial-advisors' },
      { slug: 'commercial-insurance-paid-distribution', title: 'Paid Distribution for Commercial Insurance Agencies', industry: 'commercial-insurance' },
      { slug: 'b2b-paid-distribution', title: 'Paid Distribution for Complex-Sale B2B Firms', industry: 'b2b' },
    ],
  },
  'direct-distribution-by-industry': {
    title: 'Direct Distribution by Industry',
    description: 'How firms identify the accounts, people and signals that matter, and reach them directly.',
    distribution: 'direct',
    entries: [
      { slug: 'wealth-management-direct-distribution', title: 'Direct Distribution for Wealth Management Firms', industry: 'wealth-management' },
      { slug: 'commercial-insurance-direct-distribution', title: 'Direct Distribution for Commercial Insurance Agencies', industry: 'commercial-insurance' },
      { slug: 'commercial-real-estate-direct-distribution', title: 'Direct Distribution for Commercial Real Estate Firms', industry: 'commercial-real-estate' },
      { slug: 'b2b-direct-distribution', title: 'Direct Distribution for Complex-Sale B2B Firms', industry: 'b2b' },
    ],
  },
}

export const SERIES_ORDER: SeriesSlug[] = ['ai-search-by-industry', 'paid-distribution-by-industry', 'direct-distribution-by-industry']

/** Serializable post shape shared by server pages and client filters. */
export type PostSummary = {
  slug: string
  title: string
  description: string
  standfirst: string
  date: string
  updated?: string
  distribution: DistributionSlug
  industry: IndustrySlug
  secondaryIndustries: IndustrySlug[]
  topics: TopicSlug[]
  contentType: ContentTypeSlug
  series?: SeriesSlug
  featured: boolean
  image?: string
  readingMinutes: number
  videoDuration?: string
  authorName?: string
}

export const postHref = (slug: string) => `/blog/${slug}`

export function postIndustries(post: Pick<PostSummary, 'industry' | 'secondaryIndustries'>): IndustrySlug[] {
  return [post.industry, ...post.secondaryIndustries]
}

/** Matches a post to an industry, treating every B2B sector as part of B2B. */
export function matchesIndustry(post: Pick<PostSummary, 'industry' | 'secondaryIndustries'>, industry: IndustrySlug) {
  return postIndustries(post).some((s) => s === industry || (industry === 'b2b' && INDUSTRY_TAXONOMY[s].group === 'b2b'))
}

export function isFinancialServices(post: Pick<PostSummary, 'industry' | 'secondaryIndustries'>) {
  return postIndustries(post).some((s) => INDUSTRY_TAXONOMY[s].group === 'financial-services')
}

export function formatPostDate(date: string) {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00` : date)
  if (Number.isNaN(d.getTime())) return date
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function timeLabel(post: Pick<PostSummary, 'contentType' | 'readingMinutes' | 'videoDuration'>) {
  if (post.contentType === 'video-guide' && post.videoDuration) return `${post.videoDuration} watch`
  return `${post.readingMinutes} min read`
}
