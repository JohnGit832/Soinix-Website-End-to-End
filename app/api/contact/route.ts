import { Resend } from 'resend'
import { INDUSTRY_OPTIONS, INTEREST_OPTIONS, REFERRAL_OPTIONS } from '@/lib/contact-options'

// Resend test accounts can only deliver to the account owner until a domain is verified,
// so CONTACT_TO_EMAIL lets the recipient be overridden in the meantime.
const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'john@soinix.com'
// Resend only sends from verified domains. Gmail can't be verified, so until soinix.com is verified
// we send from Resend's shared test address and put the visitor in reply-to.
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'Soinix Website <onboarding@resend.dev>'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (clean(payload.company_url, 200)) return Response.json({ ok: true })

  const name = clean(payload.name, 120)
  const email = clean(payload.email, 200)
  const firm = clean(payload.firm, 160)
  const website = clean(payload.website, 300)
  const industry = clean(payload.industry, 80)
  const referral = clean(payload.referral, 80)
  const referralOther = clean(payload.referralOther, 200)
  const message = clean(payload.message, 5000)
  const interests = Array.isArray(payload.interests)
    ? payload.interests.filter((i): i is string => typeof i === 'string' && INTEREST_OPTIONS.includes(i))
    : []

  if (
    !name ||
    !EMAIL_RE.test(email) ||
    !firm ||
    !INDUSTRY_OPTIONS.includes(industry) ||
    !REFERRAL_OPTIONS.includes(referral) ||
    (referral === 'Other' && !referralOther)
  ) {
    return Response.json({ error: 'Please complete all required fields.' }, { status: 400 })
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('[contact] RESEND_API_KEY is not set')
    return Response.json({ error: 'Email is not configured yet.' }, { status: 503 })
  }

  const heardAbout = referral === 'Other' ? `Other: ${referralOther}` : referral
  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Firm', firm],
    ['Website', website || '-'],
    ['Industry', industry],
    ['Interested in', interests.join(', ') || 'Not specified'],
    ['Heard about us', heardAbout],
  ]

  const text = [...rows.map(([k, v]) => `${k}: ${v}`), '', 'Message:', message || '-'].join('\n')
  const html = `
    <table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="color:#555;vertical-align:top"><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`).join('')}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;color:#555"><strong>Message</strong></p>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(message || '-')}</p>
  `

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    replyTo: email,
    subject: `New enquiry: ${firm.replace(/[\r\n]/g, ' ')}`,
    text,
    html,
  })

  if (error) {
    console.error('[contact] Resend error:', error)
    return Response.json({ error: 'We could not send your message. Please try again.' }, { status: 502 })
  }

  return Response.json({ ok: true })
}
