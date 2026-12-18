'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export type OpportunitySource = { id: string; name: string; summary: string; steps: string[] }

type View = 'both' | string

export function OpportunitySources({
  label,
  sources,
  meeting,
  outcomes,
}: {
  label: string
  sources: OpportunitySource[]
  meeting: string
  outcomes: string[]
}) {
  const [view, setView] = useState<View>('both')
  const isOn = (id: string) => view === 'both' || view === id
  const options = [{ id: 'both', name: 'Both sources' }, ...sources.map((s) => ({ id: s.id, name: s.name }))]

  return (
    <figure className="surface-teal on-dark relative overflow-hidden rounded-[4px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <figcaption className="relative flex min-h-11 items-center justify-between gap-4 border-b border-background/12 px-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-background/60">{label}</span>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-background/40 sm:inline">Illustrative model</span>
      </figcaption>

      <div role="group" aria-label="Show opportunity source" className="relative flex flex-wrap gap-px border-b border-background/12 bg-background/12">
        {options.map((o) => {
          const on = view === o.id
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => setView(o.id)}
              className={cn(
                'flex min-h-11 flex-1 basis-40 items-center gap-2.5 px-5 text-left text-[14.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-signal',
                on ? 'bg-background/15 text-background' : 'surface-teal text-background/65 hover:text-background',
              )}
            >
              <span aria-hidden="true" className={cn('size-1.5 shrink-0', on ? 'bg-signal' : 'bg-background/25')} />
              {o.name}
            </button>
          )
        })}
      </div>

      <div className="relative grid grid-cols-1 gap-6 px-5 py-8 md:px-8 md:py-10 lg:grid-cols-12 lg:items-center lg:gap-0 lg:px-10">
        <div className="flex flex-col gap-4 lg:col-span-7">
          {sources.map((s, si) => {
            const on = isOn(s.id)
            return (
              <div
                key={s.id}
                className={cn(
                  'flex flex-col gap-4 rounded-[3px] border p-5 transition-[opacity,border-color] duration-500 motion-reduce:transition-none',
                  on ? 'border-signal/60 bg-ink/60 opacity-100' : 'border-background/12 opacity-35',
                )}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[18px] font-medium tracking-tight text-background">{s.name}</p>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/45">{`Source 0${si + 1}`}</span>
                </div>
                <p className="text-pretty text-[14.5px] leading-relaxed text-background/70">{s.summary}</p>
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
                  {s.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className={cn('rounded-[2px] border px-2.5 py-1.5 text-[13.5px] leading-snug', on ? 'border-background/25 text-background/90' : 'border-background/12 text-background/60')}>
                        {step}
                      </span>
                      {i < s.steps.length - 1 ? (
                        <span aria-hidden="true" className={cn('text-[13px]', on ? 'text-signal' : 'text-background/30')}>
                          {'\u2192'}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>
            )
          })}
        </div>

        <div aria-hidden="true" className="flex justify-center lg:col-span-1 lg:h-full lg:items-center">
          <span className="h-8 w-px bg-signal lg:h-px lg:w-full" />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <div className="flex flex-col gap-2 rounded-[3px] border border-signal bg-signal px-5 py-4 text-ink">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/65">Where both sources meet</span>
            <span className="text-[19px] font-medium leading-snug tracking-tight">{meeting}</span>
          </div>
          <ul className="flex flex-col gap-2">
            {outcomes.map((o) => (
              <li key={o} className="flex min-h-11 items-center gap-3 rounded-[3px] border border-background/20 px-4 text-[14.5px] text-background/85">
                <span aria-hidden="true" className="size-1.5 shrink-0 bg-signal" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  )
}
