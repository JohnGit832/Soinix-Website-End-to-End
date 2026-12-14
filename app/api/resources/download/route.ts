import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { findAsset, getPublishedResource } from '@/lib/resources'
import { verifyDownload } from '@/lib/resource-access'
import { clientIp, rateLimit } from '@/lib/rate-limit'
import { resourceHref } from '@/lib/resources-taxonomy'

const ASSET_ROOT = path.join(process.cwd(), 'content', 'resources', 'assets')

const MIME: Record<string, string> = {
  pdf: 'application/pdf',
  zip: 'application/zip',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  csv: 'text/csv; charset=utf-8',
  png: 'image/png',
  jpg: 'image/jpeg',
  md: 'text/markdown; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
}

function expired(slug: string | null) {
  const back = slug && /^[a-z0-9-]{1,120}$/.test(slug) ? resourceHref(slug) : '/resources/ai'
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Link expired</title><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>This download link has expired</h1><p>Links are valid for a limited time. Request a fresh copy and we will send you a new one.</p><p><a href="${back}#get-the-guide">Request a new link</a></p></body>`,
    { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' } },
  )
}

export async function GET(request: Request) {
  if (!rateLimit(`download:${clientIp(request)}`, 30, 10 * 60 * 1000)) {
    return new Response('Too many requests.', { status: 429 })
  }

  const params = new URL(request.url).searchParams
  const slug = params.get('r')
  const assetId = params.get('a')
  const expires = params.get('e')
  const signature = params.get('s')

  if (!slug || !assetId || !expires || !signature || !verifyDownload(slug, assetId, expires, signature)) {
    return expired(slug)
  }

  const entry = await getPublishedResource(slug)
  const asset = entry ? findAsset(entry, assetId) : null
  if (!entry || !asset) return expired(slug)
  if (asset.access !== 'protected' || !asset.file) {
    const href = asset.url
    return href ? Response.redirect(new URL(href, request.url), 302) : expired(slug)
  }

  const filePath = path.resolve(ASSET_ROOT, asset.file)
  if (!filePath.startsWith(ASSET_ROOT + path.sep)) return new Response('Not found.', { status: 404 })

  let file: Buffer
  try {
    file = await readFile(filePath)
  } catch {
    console.error('[resources] missing asset file:', asset.file)
    return new Response('This file is temporarily unavailable.', { status: 404 })
  }

  const ext = path.extname(filePath).slice(1).toLowerCase()
  const name = (asset.downloadName ?? path.basename(filePath)).replace(/[^a-zA-Z0-9._-]/g, '-')
  console.log('[resources] download', JSON.stringify({ resource: slug, asset: assetId }))

  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': MIME[ext] ?? 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${name}"`,
      'Content-Length': String(file.length),
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
