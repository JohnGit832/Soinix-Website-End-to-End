/**
 * IndexNow settings. The key is public by design: search engines verify ownership by
 * fetching KEY_LOCATION, which is served from public/<key>.txt.
 */
export const INDEXNOW_KEY = '2c0838f0c16d3d6124bdab596ab76a76'
export const SITE_ORIGIN = 'https://soinix.com'
export const SITE_HOST = 'soinix.com'
export const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

/** Never submitted, even if linked or listed somewhere. */
export const EXCLUDED_PREFIXES = ['/api/', '/_next/', '/_vercel/']

/** Protocol limit per POST request. */
export const MAX_URLS_PER_REQUEST = 10000
/** Bounded retries within one run (first attempt included). */
export const MAX_REQUEST_ATTEMPTS = 4
/** A URL whose submission keeps failing is retried on this many later deployments, then dropped. */
export const MAX_PENDING_ATTEMPTS = 5
/** Abort without submitting if more previously indexable pages than this disappear at once. */
export const MASS_REMOVAL_MIN = 5
export const MASS_REMOVAL_RATIO = 0.3
