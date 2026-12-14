/** Legacy capability and company routes consolidated into the three distribution capabilities. */
const LEGACY_REDIRECTS = [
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
]

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Gated resource files live outside public/ and are read by the API routes at request time.
  outputFileTracingIncludes: {
    '/**': ['./.v0-cms/**/*.md'],
    '/api/resources/**': ['./content/resources/assets/**/*'],
  },
  async redirects() {
    return LEGACY_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true }))
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
