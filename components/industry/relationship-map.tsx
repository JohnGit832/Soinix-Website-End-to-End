'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export type Relationship = { name: string; body: string; opportunities: string[] }

export function RelationshipMap({
  label,
  relationships,
  opportunities,
}: {
  label: string
  relationships: Relationship[]
  opportunities: string[]
}) {
  const [active, setActive] = useState(0)
  const current = relationships[active]
  const y = (i: number, n: number) => ((i + 0.5) / n) * 100

  return (
    <figure className="surface-teal on-dark relative overflow-hidden rounded-[4px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <figcaption className="relative flex min-h-11 items-center justify-between gap-4 border-b border-background/12 px-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-background/60">{label}</span>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-background/40 sm:inline">Illustrative map</span>
      </figcaption>

      <div className="relative grid grid-cols-1 gap-8 px-5 py-8 md:px-8 md:py-10 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] md:gap-0 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/45">Relationships</p>
            <ul className="flex flex-1 flex-col justify-between gap-2">
              {relationships.map((r, i) => {
                const on = i === active
                return (
                  <li key={r.name}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={cn(
                        'flex min-h-11 w-full items-center gap-3 rounded-[3px] border px-3 text-left text-[14.5px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal',
                        on ? 'border-signal bg-signal text-ink' : 'border-background/20 bg-background/5 text-background/80 hover:border-background/45',
                      )}
                    >
                      <span aria-hidden="true" className={cn('size-1.5 shrink-0', on ? 'bg-ink' : 'bg-background/30')} />
                      {r.name}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden h-full w-full overflow-visible pt-6 md:block">
            {relationships.map((r, i) =>
              r.opportunities.map((o) => {
                const j = opportunities.indexOf(o)
                const on = i === active
                const y1 = y(i, relationships.length)
                const y2 = y(j, opportunities.length)
                return (
                  <path
                    key={`${r.name}-${o}`}
                    d={`M0 ${y1} C50 ${y1}, 50 ${y2}, 100 ${y2}`}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    strokeWidth={on ? 1.75 : 1}
                    className={cn(
                      'transition-[opacity,stroke] duration-500 motion-reduce:transition-none',
                      on ? 'stroke-signal opacity-100' : 'stroke-background opacity-10',
                    )}
                  />
                )
              }),
            )}
          </svg>

          <div className="flex flex-col gap-2">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/45">Opportunities</p>
            <ul className="flex flex-1 flex-col justify-between gap-2">
              {opportunities.map((o) => {
                const on = current.opportunities.includes(o)
                return (
                  <li
                    key={o}
                    className={cn(
                      'flex min-h-11 items-center rounded-[3px] border px-3 text-[14.5px] transition-colors duration-300',
                      on ? 'border-signal/70 bg-ink text-background' : 'border-background/12 text-background/40',
                    )}
                  >
                    {o}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-background/12 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-6" aria-live="polite">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-signal">Selected relationship</p>
          <p className="text-[24px] font-medium leading-tight tracking-tight text-background">{current.name}</p>
          <p className="text-pretty text-[15.5px] leading-relaxed text-background/70">{current.body}</p>
          <p className="text-pretty text-[14.5px] leading-relaxed text-background/85">
            <span className="font-medium text-background">Often leads to: </span>
            {current.opportunities.join(', ')}
          </p>
        </div>
      </div>

      <details className="group relative border-t border-background/12">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-background/55 transition-colors hover:text-background [&::-webkit-details-marker]:hidden">
          Every relationship, as text
          <span aria-hidden="true" className="text-[15px] transition-transform duration-200 group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="grid grid-cols-1 gap-6 px-5 pb-6 md:grid-cols-2">
          {relationships.map((r) => (
            <div key={r.name} className="flex flex-col gap-2">
              <p className="text-[15px] font-medium text-background">{r.name}</p>
              <p className="text-[14px] leading-relaxed text-background/70">{r.body}</p>
              <p className="text-[14px] leading-relaxed text-background/60">{`Often leads to: ${r.opportunities.join(', ')}`}</p>
            </div>
          ))}
        </div>
      </details>
    </figure>
  )
}
