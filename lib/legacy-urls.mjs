/**
 * Retired URLs, shared by next.config.mjs (redirects) and the IndexNow notifier
 * (scripts/indexnow.mjs), so a new redirect is also reported to search engines.
 * Sources are exact paths without trailing slashes; Next.js strips trailing slashes first.
 */

/** Permanent (308) redirects for retired URLs that have a genuinely equivalent replacement. */
export const LEGACY_REDIRECTS = [
  ['/solutions/market-and-niche-expansion', '/direct-distribution#opportunity-mapping'],
  ['/solutions/signal-based-acquisition', '/direct-distribution#market-intelligence'],
  ['/solutions/new-demand', '/direct-distribution'],
  ['/solutions/existing-relationships', '/insurance-agencies'],
  ['/solutions/strategic-referral-partner-acquisition', '/direct-distribution#account-prioritization'],
  ['/solutions/relationship-expansion-and-referral-activation', '/direct-distribution'],
  ['/solutions', '/#distribution'],
  ['/revenue-activation', '/'],
  ['/revenue-plays', '/#distribution'],
  ['/how-it-works', '/about#approach'],
  ['/how-we-work', '/about#how-we-work'],
  ['/our-approach', '/about#approach'],
  ['/industries/b2b', '/b2b'],
  ['/industries/wealth-management', '/financial-services/wealth-management'],
  ['/industries/financial-advisors', '/financial-services/financial-advisors'],
  ['/industries/commercial-insurance', '/insurance-agencies'],
  ['/capabilities/paid-distribution', '/paid-distribution'],
  ['/capabilities/direct-distribution', '/direct-distribution'],
  ['/capabilities/organic-distribution', '/organic-distribution'],
  ['/capabilities', '/#distribution'],
  // Retired WordPress pages with a direct equivalent.
  ['/about-us', '/about'],
  ['/privacy-policy-2', '/privacy'],
]

/** Retired WordPress pages with no equivalent. They return 404 and are reported to IndexNow once. */
export const RETIRED_PATHS = ['/home-service-improvement', '/cleaning-services']
