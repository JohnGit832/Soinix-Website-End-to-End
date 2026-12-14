import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Check, FileText } from 'lucide-react'
import { Content } from 'v0-cms/react'
import { cn } from '@/lib/utils'
import { CopyButton, DownloadButton } from '@/components/resources/resource-client'
import { publicAssetHref, type ResourceAsset, type ResourceBlock } from '@/lib/resources'

function Md({ markdown, className }: { markdown?: string; className?: string }) {
  if (!markdown) return null
  return <Content markdown={markdown} className={cn('article-prose', className)} />
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-background/55">{children}</p>
}

function Label({ children }: { children: React.ReactNode }) {
  return <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-background">{children}</h4>
}

function CodeBlock({ label, code }: { label?: string; code: string }) {
  const trimmed = code.replace(/\n+$/, '')
  return (
    <figure className="surface-deep overflow-hidden rounded-[4px]">
      <figcaption className="flex items-center justify-between gap-4 border-b border-background/15 py-1 pl-4 pr-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-background/60">{label ?? 'Terminal'}</span>
        <CopyButton text={trimmed} />
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-relaxed text-background">
        <code>{trimmed}</code>
      </pre>
    </figure>
  )
}

function PromptBlock({ prompt, heading = 'Starter prompt' }: { prompt: string; heading?: string }) {
  return (
    <figure className="flex flex-col gap-3 rounded-[4px] border border-background/20 bg-[#006258]/[0.04] p-5">
      <figcaption className="flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-background">{heading}</span>
        <CopyButton text={prompt} label="Copy prompt" />
      </figcaption>
      <blockquote className="text-pretty text-[16px] leading-relaxed text-background/85">{prompt}</blockquote>
    </figure>
  )
}

function SourceList({ sources }: { sources: { label: string; url: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {sources.map((s) => (
        <li key={s.url}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-background/20 px-3 text-[13.5px] text-background/80 transition-colors hover:border-background hover:text-background"
          >
            {s.label}
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function ToolBlock({ b }: { b: ResourceBlock }) {
  const headingId = b.id ? `${b.id}-heading` : undefined
  return (
    <section id={b.id} aria-labelledby={headingId} className="flex scroll-mt-28 flex-col gap-8 border-t border-background/20 pt-10">
      <header className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          {b.number ? <span className="font-mono text-[40px] font-medium leading-none tabular-nums text-background/25">{b.number}</span> : null}
          {b.category ? <Eyebrow>{b.category}</Eyebrow> : null}
        </div>
        <h2 id={headingId} className="text-display text-balance font-medium text-background">{b.heading}</h2>
        <Md markdown={b.body} className="text-[17px]" />
        {b.repo ? (
          <a
            href={b.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-[12.5px] text-background underline decoration-background/30 underline-offset-4 hover:decoration-background"
          >
            {b.repo.replace(/^https:\/\//, '')}
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </header>

      {b.flow.length ? (
        <div className="flex flex-col gap-3">
          <Label>How it works</Label>
          <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
            {b.flow.map((step, i) => (
              <li key={step} className="flex items-center gap-2 sm:flex-1">
                <span className="flex min-h-12 flex-1 items-center rounded-[4px] border border-background/20 px-4 text-[14.5px] text-background">{step}</span>
                {i < b.flow.length - 1 ? <ArrowRight aria-hidden="true" className="size-4 shrink-0 rotate-90 text-background/45 sm:rotate-0" /> : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {b.useCases.length ? (
        <div className="flex flex-col gap-3">
          <Label>Use cases</Label>
          <ul className="grid gap-3 sm:grid-cols-3">
            {b.useCases.map((u) => (
              <li key={u.title} className="flex flex-col gap-1.5 rounded-[4px] bg-[#006258]/[0.05] p-4">
                <span className="text-[15px] font-medium text-background">{u.title}</span>
                <span className="text-pretty text-[14.5px] leading-relaxed text-background/70">{u.body}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {b.requirements ? (
        <div className="flex flex-col gap-2">
          <Label>Requirements</Label>
          <Md markdown={b.requirements} />
        </div>
      ) : null}

      {b.steps.length || b.commands.length ? (
        <div className="flex flex-col gap-4">
          <Label>Setup</Label>
          {b.steps.length ? (
            <ol className="flex flex-col gap-3">
              {b.steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-background/30 font-mono text-[11px] tabular-nums text-background">{i + 1}</span>
                  <Md markdown={s} className="flex-1" />
                </li>
              ))}
            </ol>
          ) : null}
          {b.commands.map((c, i) => (
            <CodeBlock key={`${c.label}-${i}`} label={c.label} code={c.code} />
          ))}
        </div>
      ) : null}

      {b.prompt ? <PromptBlock prompt={b.prompt} /> : null}

      <div className="grid gap-6 md:grid-cols-2">
        {b.verify ? (
          <div className="flex flex-col gap-2">
            <Label>Confirm it works</Label>
            <Md markdown={b.verify} className="text-[15.5px]" />
          </div>
        ) : null}
        {b.limits ? (
          <div className="flex flex-col gap-2">
            <Label>Limits and license</Label>
            <Md markdown={b.limits} className="text-[15.5px]" />
          </div>
        ) : null}
      </div>

      {b.sources.length ? (
        <div className="flex flex-col gap-3">
          <Label>Official sources</Label>
          <SourceList sources={b.sources} />
        </div>
      ) : null}
    </section>
  )
}

export function DownloadPanel({
  resource,
  asset,
  title,
  includes,
}: {
  resource: string
  asset: ResourceAsset
  title: string
  includes?: string[]
}) {
  const href = publicAssetHref(asset)
  if (!href) return null
  const headingId = `download-${asset.id}`
  const meta = [asset.format, asset.pages ? `${asset.pages} pages` : null, asset.size ?? null].filter(Boolean).join(' / ')
  return (
    <aside aria-labelledby={headingId} className="surface-teal relative flex flex-col gap-6 overflow-hidden rounded-[4px] p-6 md:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
      <div className="relative flex flex-col gap-3">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
          <FileText aria-hidden="true" className="size-3.5" />
          Free {meta}
        </p>
        <h2 id={headingId} className="text-pretty text-[26px] font-medium leading-tight tracking-tight text-background">
          {asset.formHeadline ?? `Take ${title} with you`}
        </h2>
        {asset.formDescription ? <p className="text-pretty text-[15.5px] leading-relaxed text-background/75">{asset.formDescription}</p> : null}
      </div>
      {includes?.length ? (
        <ul className="relative flex flex-col gap-2">
          {includes.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-background/85">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-signal" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="relative">
        <DownloadButton resource={resource} asset={asset.id} href={href} label={asset.ctaLabel} downloadName={asset.downloadName} />
      </div>
    </aside>
  )
}

export function ResourceBlocks({
  blocks,
  resource,
  title,
  assets,
}: {
  blocks: ResourceBlock[]
  resource: string
  title: string
  assets: ResourceAsset[]
}) {
  return (
    <div className="flex flex-col gap-14">
      {blocks.map((b, i) => {
        const key = b.id ?? `${b.type}-${i}`
        const headingId = b.id ? `${b.id}-heading` : undefined

        switch (b.type) {
          case 'tool':
            return <ToolBlock key={key} b={b} />

          case 'section':
            return (
              <section key={key} id={b.id} aria-labelledby={headingId} className="flex scroll-mt-28 flex-col gap-5">
                {b.eyebrow ? <Eyebrow>{b.eyebrow}</Eyebrow> : null}
                {b.heading ? <h2 id={headingId} className="text-display text-balance font-medium text-background">{b.heading}</h2> : null}
                <Md markdown={b.body} />
              </section>
            )

          case 'steps':
          case 'checklist': {
            const checklist = b.type === 'checklist'
            return (
              <section
                key={key}
                id={b.id}
                aria-labelledby={headingId}
                className={cn('flex scroll-mt-28 flex-col gap-5', checklist && 'rounded-[4px] border border-background/20 p-6 md:p-8')}
              >
                {b.eyebrow ? <Eyebrow>{b.eyebrow}</Eyebrow> : null}
                {b.heading ? <h2 id={headingId} className="text-[28px] font-medium leading-tight tracking-tight text-background">{b.heading}</h2> : null}
                <Md markdown={b.body} />
                <ol className="flex flex-col gap-3">
                  {b.items.map((item, n) => (
                    <li key={item} className="flex gap-4">
                      {checklist ? (
                        <span aria-hidden="true" className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-[3px] border border-background/40">
                          <Check className="size-3 text-background" />
                        </span>
                      ) : (
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-background font-mono text-[11px] tabular-nums text-ink">{n + 1}</span>
                      )}
                      <Md markdown={item} className="flex-1" />
                    </li>
                  ))}
                </ol>
              </section>
            )
          }

          case 'callout':
            return (
              <aside
                key={key}
                id={b.id}
                aria-label={b.heading ?? 'Note'}
                className={cn(
                  'flex flex-col gap-2 rounded-[4px] border-l-0 p-5',
                  b.tone === 'warning' ? 'surface-cream' : 'bg-[#006258]/[0.06]',
                )}
              >
                {b.heading ? <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-background">{b.heading}</p> : null}
                <Md markdown={b.body} className="text-[15.5px]" />
              </aside>
            )

          case 'prompt':
            return b.prompt ? (
              <div key={key} id={b.id} className="scroll-mt-28">
                <PromptBlock prompt={b.prompt} heading={b.heading} />
              </div>
            ) : null

          case 'code':
            return (
              <div key={key} id={b.id} className="flex scroll-mt-28 flex-col gap-3">
                {b.heading ? <h3 className="text-[20px] font-medium text-background">{b.heading}</h3> : null}
                {b.commands.map((c, n) => (
                  <CodeBlock key={n} label={c.label} code={c.code} />
                ))}
              </div>
            )

          case 'table':
            return (
              <section key={key} id={b.id} aria-labelledby={headingId} className="flex scroll-mt-28 flex-col gap-4">
                {b.heading ? <h2 id={headingId} className="text-[28px] font-medium tracking-tight text-background">{b.heading}</h2> : null}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[15px]">
                    <thead>
                      <tr>
                        {b.columns.map((c) => (
                          <th key={c} scope="col" className="border-b border-background/30 py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-background">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r, n) => (
                        <tr key={n}>
                          {r.cells.map((cell, m) => (
                            <td key={m} className="border-b border-background/15 py-3 pr-4 align-top text-background/80">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )

          case 'image':
            return b.src ? (
              <figure key={key} id={b.id} className="flex flex-col gap-3">
                <Image src={b.src} alt={b.alt ?? ''} width={1200} height={800} className="h-auto w-full rounded-[4px] border border-background/15" />
                {b.caption ? <figcaption className="text-[13.5px] text-background/60">{b.caption}</figcaption> : null}
              </figure>
            ) : null

          case 'video':
            return b.videoUrl ? (
              <p key={key} id={b.id}>
                <a href={b.videoUrl} target="_blank" rel="noopener noreferrer" className="text-background underline underline-offset-4">
                  {b.heading ?? 'Watch the video'}
                </a>
              </p>
            ) : null

          case 'download': {
            const asset = assets.find((a) => a.id === b.asset) ?? assets[0]
            return asset ? <DownloadPanel key={key} resource={resource} asset={asset} title={title} /> : null
          }

          default:
            return null
        }
      })}
    </div>
  )
}
