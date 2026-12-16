import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

/*
 * Blog taxonomy. Slugs are stored in content files; labels and routing live in lib/blog.ts.
 * Secondary B2B sectors are blog taxonomy only and never become primary site Industries.
 */
export const DISTRIBUTION_SLUGS = ['organic', 'paid', 'direct'] as const

export const PRIMARY_INDUSTRY_SLUGS = ['wealth-management', 'financial-advisors', 'commercial-insurance', 'b2b'] as const

export const B2B_SECTOR_SLUGS = [
  'commercial-real-estate',
  'manufacturing',
  'saas-technology',
  'professional-services',
  'healthcare',
  'accounting',
  'legal',
  'business-consulting',
  'logistics',
  'other-b2b',
] as const

export const INDUSTRY_SLUGS = [...PRIMARY_INDUSTRY_SLUGS, ...B2B_SECTOR_SLUGS] as const

export const TOPIC_SLUGS = [
  'aeo',
  'ai-search',
  'geo',
  'seo',
  'content-authority',
  'digital-pr',
  'meta-ads',
  'youtube-ads',
  'google-ads',
  'paid-media',
  'demand-generation',
  'cold-email',
  'account-intelligence',
  'tam-mapping',
  'direct-outreach',
  'market-intelligence',
  'market-expansion',
  'coi-strategy',
  'liquidity-events',
  'organic-growth',
  'client-acquisition',
] as const

export const CONTENT_TYPE_SLUGS = ['video-guide', 'article', 'analysis', 'playbook', 'research', 'case-study'] as const

export const SERIES_SLUGS = ['ai-search-by-industry', 'paid-distribution-by-industry', 'direct-distribution-by-industry'] as const

const durationPattern = /^\d{1,2}:\d{2}(:\d{2})?$/

/*
 * Resource library taxonomy. Labels live in lib/resources-taxonomy.ts.
 */
export const RESOURCE_TYPE_SLUGS = [
  'guide',
  'playbook',
  'toolkit',
  'template',
  'checklist',
  'framework',
  'report',
  'prompt-library',
  'worksheet',
  'tutorial',
  'video',
  'case-study',
] as const

export const RESOURCE_CATEGORY_SLUGS = [
  'ai-agents',
  'claude',
  'ai-coding',
  'ai-research',
  'ai-security',
  'automation',
  'content-creation',
  'growth-distribution',
  'marketing',
] as const

export const RESOURCE_AUDIENCE_SLUGS = ['founders', 'developers', 'marketers', 'operators', 'agencies', 'growth-teams'] as const

export const RESOURCE_LEVEL_SLUGS = ['beginner', 'intermediate', 'advanced'] as const

export const RESOURCE_BLOCK_TYPES = [
  'section',
  'tool',
  'steps',
  'checklist',
  'prompt',
  'code',
  'callout',
  'table',
  'image',
  'video',
  'download',
] as const

const resourceLink = z.object({ label: z.string(), url: fields.url() })

/* Private files live in content/resources/assets/<folder>/<file>. Never under public/. */
const assetPathPattern = /^[a-z0-9-]+\/[a-z0-9-]+\.(pdf|zip|docx|xlsx|pptx|csv|png|jpg|md|txt)$/
const publicUrlPattern = /^(\/(?!\/)[^\s"'<>]*|https:\/\/[^\s"'<>]+)$/

const resourceBlock = z.object({
  type: z.enum(RESOURCE_BLOCK_TYPES),
  id: z.string().regex(/^[a-z0-9-]+$/, 'Lowercase letters, numbers and hyphens').optional().describe('Anchor ID. Headed blocks appear in the table of contents.'),
  eyebrow: z.string().optional(),
  heading: z.string().optional(),
  body: fields.markdown().optional(),
  number: z.string().optional().describe('Tool blocks: display number, e.g. 01.'),
  category: z.string().optional().describe('Tool blocks: short category line.'),
  repo: fields.url().optional().describe('Tool blocks: primary repository URL.'),
  flow: z.array(z.string()).default([]).describe('Tool blocks: how it works, as an ordered chain.'),
  useCases: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
  requirements: fields.markdown().optional(),
  steps: z.array(z.string()).default([]),
  commands: z
    .array(z.object({ label: z.string().optional(), language: z.string().default('bash'), code: fields.textarea() }))
    .default([]),
  prompt: fields.textarea().optional(),
  verify: fields.markdown().optional(),
  limits: fields.markdown().optional(),
  sources: z.array(resourceLink).default([]),
  items: z.array(z.string()).default([]).describe('Checklist and step items.'),
  tone: z.enum(['note', 'warning', 'tip']).default('note'),
  columns: z.array(z.string()).default([]),
  rows: z.array(z.object({ cells: z.array(z.string()) })).default([]),
  src: fields.image().optional(),
  alt: z.string().optional(),
  caption: z.string().optional(),
  videoUrl: fields.url().optional(),
  asset: z.string().optional().describe('Download blocks: asset ID to place inline.'),
})

const resourceAsset = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  access: z
    .enum(['public', 'protected'])
    .default('public')
    .describe('Public assets download straight from `url`. Protected assets are emailed as signed, expiring links to `file`.'),
  url: z
    .string()
    .regex(publicUrlPattern, 'Use a site path like /downloads/guide.pdf or a full https:// link')
    .optional()
    .describe('Public download URL, e.g. /downloads/guide.pdf or https://drive.google.com/uc?export=download&id=FILE_ID'),
  file: z
    .string()
    .regex(assetPathPattern, 'Use <folder>/<file>.<ext> inside content/resources/assets')
    .optional()
    .describe('Protected assets only: file inside content/resources/assets.'),
  downloadName: z.string().optional().describe('File name the visitor receives (site-hosted files only).'),
  format: z.string().default('PDF'),
  pages: z.number().int().positive().optional(),
  size: z.string().optional().describe('Optional file size label, e.g. 2.4 MB'),
  ctaLabel: z.string().default('Download the Free Guide'),
  emailDelivery: z.boolean().default(true).describe('Offer the optional "send it to my inbox" form.'),
  formHeadline: z.string().optional(),
  formDescription: z.string().optional(),
  emailSubject: z.string().optional(),
  emailIntro: fields.textarea().optional(),
  linkValidDays: z.number().int().min(1).max(30).default(7),
})

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog',
      schema: defaultSchema.extend({
        standfirst: fields.textarea().describe('One or two sentences under the H1. Make the industry, problem and value obvious.'),
        seoTitle: z.string().optional(),
        canonical: fields.url().optional(),
        updated: fields.date().optional(),
        featured: z.boolean().default(false),
        noindex: z.boolean().default(false),
        contentType: z.enum(CONTENT_TYPE_SLUGS).default('article'),
        distribution: z.enum(DISTRIBUTION_SLUGS),
        industry: z.enum(INDUSTRY_SLUGS),
        secondaryIndustries: z.array(z.enum(INDUSTRY_SLUGS)).default([]),
        topics: z.array(z.enum(TOPIC_SLUGS)).default([]),
        series: z.enum(SERIES_SLUGS).optional(),
        author: fields.reference('authors').optional(),
        ogImage: fields.image().optional(),
        keyTakeaways: z.array(z.string()).default([]),
        videoUrl: fields.url().optional().describe('YouTube, Vimeo or a direct video file URL.'),
        videoThumbnail: fields.image().optional(),
        videoDuration: z.string().regex(durationPattern, 'Use m:ss or h:mm:ss').optional(),
        videoUploadDate: fields.date().optional(),
        transcript: fields.markdown().optional(),
        queries: z.array(z.object({ query: z.string(), context: z.string().optional() })).default([]),
        stateFramework: z
          .object({ current: z.string(), competitive: z.string(), future: z.string() })
          .optional(),
        faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
        sources: z.array(z.object({ label: z.string(), url: fields.url() })).default([]),
        ctaType: z.enum(DISTRIBUTION_SLUGS).optional(),
        leadMagnet: z
          .object({ title: z.string(), benefit: z.string(), format: z.string().default('PDF') })
          .optional(),
        related: z.array(z.string()).default([]),
      }),
    }),
    resources: defineCollection({
      label: 'AI Resources',
      schema: defaultSchema.extend({
        label: z.string().optional().describe('Short label above the title, e.g. CLAUDE AI.'),
        headline: z.string().optional().describe('Benefit-driven headline shown under the branded name. Lead with the outcome, not the tech.'),
        standfirst: fields.textarea().describe('Short benefit-led intro under the headline. Separate paragraphs with a blank line.'),
        readingTime: z.number().int().positive().optional().describe('Minutes. Leave empty to calculate from the content.'),
        closing: fields.markdown().optional().describe('Closing message at the end of the article.'),
        cardDescription: z.string().optional().describe('Short description on the library card. Defaults to the SEO description.'),
        closingDownload: z.boolean().default(false).describe('Repeat the primary download button after the closing message.'),
        readCtaLabel: z.string().optional().describe('Label for the hero link that scrolls to the guide. Defaults to "Read the Setup Instructions".'),
        repo: fields.url().optional().describe('Original source repository, shown beneath the introduction.'),
        repoLabel: z.string().optional().describe('Repository link text, e.g. coreyhaines31/marketingskills'),
        seoTitle: z.string().optional(),
        canonical: fields.url().optional(),
        updated: fields.date().optional(),
        featured: z.boolean().default(false),
        noindex: z.boolean().default(false),
        aliases: z.array(z.string().regex(/^[a-z0-9-]+$/)).default([]).describe('Previous slugs. They redirect permanently to this resource.'),
        resourceType: z.enum(RESOURCE_TYPE_SLUGS),
        categories: z.array(z.enum(RESOURCE_CATEGORY_SLUGS)).min(1),
        audiences: z.array(z.enum(RESOURCE_AUDIENCE_SLUGS)).default([]),
        level: z.enum(RESOURCE_LEVEL_SLUGS).default('beginner'),
        series: z.string().optional().describe('Series label, e.g. AI Resource Series / Vol. 01'),
        coverItems: z.array(z.string()).default([]).describe('Short labels shown on the generated cover, up to five.'),
        thumbnailAlt: z.string().optional(),
        ogImage: fields.image().optional(),
        keyTakeaways: z.array(z.string()).default([]),
        includes: z.array(z.string()).default([]).describe('What is inside the download.'),
        previews: z.array(z.object({ src: fields.image(), alt: z.string() })).default([]),
        blocks: z.array(resourceBlock).default([]),
        assets: z.array(resourceAsset).default([]),
        faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
        disclaimer: fields.markdown().optional(),
        related: z.array(z.string()).default([]),
      }),
    }),
    authors: defineCollection({
      label: 'Authors',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        role: z.string().optional(),
        avatar: fields.image().optional(),
        bio: fields.textarea().optional(),
        url: fields.url().optional(),
        linkedin: fields.url().optional(),
      }),
    }),
  },
})
