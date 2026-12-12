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
