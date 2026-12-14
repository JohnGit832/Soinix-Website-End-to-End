import { createHmac, timingSafeEqual } from 'node:crypto'

/*
 * Download links are HMAC-signed and expire. Without RESOURCE_DOWNLOAD_SECRET the gated
 * download stays closed: there is no fallback secret.
 */
function getSecret() {
  const secret = process.env.RESOURCE_DOWNLOAD_SECRET
  return secret && secret.length >= 32 ? secret : null
}

export function downloadsConfigured() {
  return getSecret() !== null
}

function sign(secret: string, resource: string, asset: string, expires: number) {
  return createHmac('sha256', secret).update(`${resource}\n${asset}\n${expires}`).digest('base64url')
}

export function createDownloadUrl(origin: string, resource: string, asset: string, validDays: number) {
  const secret = getSecret()
  if (!secret) return null
  const expires = Math.floor(Date.now() / 1000) + validDays * 86400
  const params = new URLSearchParams({ r: resource, a: asset, e: String(expires), s: sign(secret, resource, asset, expires) })
  return `${origin}/api/resources/download?${params}`
}

export function verifyDownload(resource: string, asset: string, expires: string, signature: string) {
  const secret = getSecret()
  if (!secret || !/^\d{1,12}$/.test(expires)) return false
  const exp = Number(expires)
  if (exp < Math.floor(Date.now() / 1000)) return false
  const expected = Buffer.from(sign(secret, resource, asset, exp))
  const given = Buffer.from(signature)
  return expected.length === given.length && timingSafeEqual(expected, given)
}
