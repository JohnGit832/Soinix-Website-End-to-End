import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { isIndexableDeployment } from '@/lib/indexing'

/**
 * Crawler policy. Every agent below is allowed; the groups are listed explicitly so
 * the policy is documented and a future change to one group cannot silently affect another.
 * Search/retrieval agents decide AI-search and web-search visibility. Training agents only
 * decide whether public content may be used for model training; they do not control search visibility.
 */
const SEARCH_AND_RETRIEVAL_AGENTS = [
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
]

const TRAINING_AGENTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']

export default function robots(): MetadataRoute.Robots {
  if (!isIndexableDeployment()) {
    return { rules: [{ userAgent: '*', disallow: '/' }] }
  }
  return {
    rules: [
      { userAgent: SEARCH_AND_RETRIEVAL_AGENTS, allow: '/' },
      { userAgent: TRAINING_AGENTS, allow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}
