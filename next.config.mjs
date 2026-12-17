import { INDEXNOW_KEY } from './lib/indexnow/config.mjs'
import { LEGACY_REDIRECTS } from './lib/legacy-urls.mjs'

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
    const rules = [{ source: '/:path*', headers: securityHeaders }]
    // Lets the IndexNow workflow confirm soinix.com production is serving a given commit
    // before it crawls; preview deployments never send this header.
    if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_GIT_COMMIT_SHA) {
      rules.push({
        source: `/${INDEXNOW_KEY}.txt`,
        headers: [{ key: 'X-Soinix-Deployment', value: process.env.VERCEL_GIT_COMMIT_SHA }],
      })
    }
    return rules
  },
}

export default nextConfig
