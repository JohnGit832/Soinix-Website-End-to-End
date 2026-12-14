import { Resend } from 'resend'
import { absolutePublicAssetUrl, findAsset, getPublishedResource } from '@/lib/resources'
import { createDownloadUrl, downloadsConfigured } from '@/lib/resource-access'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { resourceHref } from '@/lib/resources-taxonomy'
import { SITE } from '@/lib/site'

const FROM_EMAIL = process.env.RESOURCES_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || 'Soinix <onboarding@resend.dev>'
const SEGMENT_ID = process.env.RESEND_RESOURCES_SEGMENT_ID

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/
const SLUG_RE = /^[a-z0-9-]{1,120}$/
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'referrer', 'landing'] as const

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().replace(/[\r\n\t]/g, ' ').slice(0, max) : ''
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export async function POST(request: Request) {
  if (!rateLimit(`resource:${clientIp(request)}`, 8, 10 * 60 * 1000)) {
    return Response.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 })
  }

  let payload: Record<string, unknown>
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: bots get a success response and nothing happens.
  if (clean(payload.company_url, 200)) return Response.json({ ok: true, emailed: true })

  const resourceSlug = clean(payload.resource, 120)
  const assetId = clean(payload.asset, 60)
  const email = clean(payload.email, 254).toLowerCase()
  const firstName = clean(payload.firstName, 80)
  const consent = payload.consent === true
  const requestId = clean(payload.requestId, 36)

  if (!SLUG_RE.test(resourceSlug) || !SLUG_RE.test(assetId)) {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: 'Enter a valid email address.', field: 'email' }, { status: 400 })
  }

  const entry = await getPublishedResource(resourceSlug)
  const asset = entry ? findAsset(entry, assetId) : null
  if (!entry || !asset || !asset.emailDelivery) {
    return Response.json({ error: 'This resource is not available.' }, { status: 404 })
  }

  const isProtected = asset.access === 'protected'
  let downloadUrl: string | null
  if (isProtected) {
    if (!asset.file || !downloadsConfigured()) {
      console.error('[resources] protected asset needs a file and RESOURCE_DOWNLOAD_SECRET (32+ chars)')
      return Response.json({ error: 'Downloads are temporarily unavailable. Please try again later.' }, { status: 503 })
    }
    downloadUrl = createDownloadUrl(SITE.url, entry.slug, asset.id, asset.linkValidDays)
  } else {
    downloadUrl = absolutePublicAssetUrl(asset)
  }
  if (!downloadUrl) {
    console.error('[resources] no download URL configured for', entry.slug, asset.id)
    return Response.json({ error: 'Downloads are temporarily unavailable.' }, { status: 503 })
  }

  const attributionInput = (payload.attribution ?? {}) as Record<string, unknown>
  const attribution = Object.fromEntries(
    ATTRIBUTION_KEYS.map((k) => [k, clean(attributionInput[k], 300)]).filter(([, v]) => v),
  )

  if (!process.env.RESEND_API_KEY) {
    console.error('[resources] RESEND_API_KEY is not set; returning the link without email')
    return Response.json({ ok: true, emailed: false, downloadUrl })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const title = entry.data.title
  const pageUrl = `${SITE.url}${resourceHref(entry.slug)}`
  const greeting = firstName ? `Hi ${firstName},` : 'Hi,'
  const intro = asset.emailIntro ?? `Here is your copy of ${title}.`
  const expiry = isProtected
    ? `The link works for ${asset.linkValidDays} day${asset.linkValidDays === 1 ? '' : 's'}.`
    : 'Keep this email to come back to it whenever you need it.'

  const text = [
    greeting,
    '',
    intro,
    '',
    `Download: ${downloadUrl}`,
    expiry,
    '',
    `Read it online: ${pageUrl}`,
    '',
    'Soinix',
    SITE.url,
  ].join('\n')

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#10231d;max-width:560px">
      <p>${escapeHtml(greeting)}</p>
      <p>${escapeHtml(intro)}</p>
      <p><a href="${escapeHtml(downloadUrl)}" style="display:inline-block;background:#0b5d4b;color:#ffffff;padding:12px 20px;border-radius:6px;text-decoration:none;font-weight:bold">Download the ${escapeHtml(asset.format)}</a></p>
      <p style="color:#4a5a55;font-size:13px">${escapeHtml(expiry)} You can also <a href="${escapeHtml(pageUrl)}" style="color:#0b5d4b">read it online</a>.</p>
      <p style="color:#4a5a55;font-size:13px">Soinix &middot; <a href="${SITE.url}" style="color:#0b5d4b">soinix.com</a></p>
    </div>
  `

  const idempotencyKey = UUID_RE.test(requestId) ? `resource-${entry.slug}-${asset.id}-${requestId}` : undefined
  const { error } = await resend.emails.send(
    {
      from: FROM_EMAIL,
      to: email,
      subject: (asset.emailSubject ?? `Your copy of ${title}`).replace(/[\r\n]/g, ' '),
      text,
      html,
      tags: [
        { name: 'resource', value: entry.slug.replace(/[^a-zA-Z0-9_-]/g, '_') },
        { name: 'asset', value: asset.id.replace(/[^a-zA-Z0-9_-]/g, '_') },
      ],
    },
    idempotencyKey ? { idempotencyKey } : undefined,
  )
  if (error) console.error('[resources] Resend send error:', error.message)

  if (consent) {
    const { error: contactError } = await resend.contacts.create({
      email,
      firstName: firstName || undefined,
      unsubscribed: false,
      ...(SEGMENT_ID ? { segments: [{ id: SEGMENT_ID }] } : {}),
    })
    if (contactError && !/already exists/i.test(contactError.message)) {
      console.error('[resources] Resend contact error:', contactError.message)
    }
  }

  console.log('[resources] request', JSON.stringify({ resource: entry.slug, asset: asset.id, consent, emailed: !error, ...attribution }))

  return Response.json({ ok: true, emailed: !error, downloadUrl })
}
