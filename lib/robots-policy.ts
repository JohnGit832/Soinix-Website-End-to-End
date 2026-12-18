import type { MetadataRoute } from 'next'

/**
 * Crawler policy. Every agent below is allowed; the groups are listed explicitly so
 * the policy is documented and a future change to one group cannot silently affect another.
 * Search/retrieval agents decide AI-search and web-search visibility. Training agents only
 * decide whether public content may be used for model training; they do not control search visibility.
 */
export const SEARCH_AND_RETRIEVAL_AGENTS = [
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

export const TRAINING_AGENTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot']

/**
 * No `host` field: `Host` is a retired Yandex-only directive that Bing reports as
 * "Syntax not understood". The canonical origin is already declared by canonical URLs and redirects.
 */
export function buildRobots(siteUrl: string, indexable: boolean): MetadataRoute.Robots {
  if (!indexable) {
    return { rules: [{ userAgent: '*', disallow: '/' }] }
  }
  return {
    rules: [
      { userAgent: SEARCH_AND_RETRIEVAL_AGENTS, allow: '/' },
      { userAgent: TRAINING_AGENTS, allow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}

/** Directives understood by Google and Bing. Anything else in robots.txt is reported as a syntax error. */
export const SUPPORTED_ROBOTS_DIRECTIVES = ['user-agent', 'allow', 'disallow', 'sitemap']

/** Returns every non-comment line of a robots.txt whose directive is not in the supported set. */
export function findUnsupportedRobotsLines(robotsTxt: string): string[] {
  return robotsTxt
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*$/, '').trim())
    .filter((line) => line !== '')
    .filter((line) => {
      const directive = line.split(':', 1)[0].trim().toLowerCase()
      return !line.includes(':') || !SUPPORTED_ROBOTS_DIRECTIVES.includes(directive)
    })
}
