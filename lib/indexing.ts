/**
 * Single source of truth for whether this deployment may be indexed.
 * Only Vercel's production environment (soinix.com) is indexable. Preview, development and any
 * build where VERCEL_ENV is missing fail closed to noindex, so a global noindex can never be
 * lifted by accident and an unconfigured build can never be indexed.
 */
export function isIndexableDeployment(env: Record<string, string | undefined> = process.env): boolean {
  return env.VERCEL_ENV === 'production'
}
