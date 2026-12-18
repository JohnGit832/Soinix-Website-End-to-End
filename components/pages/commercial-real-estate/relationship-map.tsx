'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export type Relationship = { name: string; body: string; opportunities: string[] }

export function RelationshipMap({ relationships, opportunities }: { relationships: Relationship[]; opportunities: string[] }) {
  const [active, setActive] = useState(0)
  const current = relationships[active]
  const y = (i: number, n: number) => ((i + 0.5) / n) * 100

  return (
    <div className="grid grid-cols-1 gap-8 rounded-xl border border-line bg-background p-6 lg:grid-cols-12 lg:gap-6 lg:p-8">
      <div className="relative grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] gap-y-2 sm:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] lg:col-span-7">
        <ul className="flex flex-col justify-between gap-2" aria-label="Relationships">
          {relationships.map((r, i) => (
            <li key={r.name}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  'flex min-h-11 w-full items-center rounded-md border px-3 text-left text-[14.5px] transition-colors duration-300',
                  i === active ? 'border-brand bg-brand text-background' : 'border-line bg-paper text-ink hover:border-brand/50',
                )}
              >
                {r.name}
              </button>
            </li>
          ))}
        </ul>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          {relationships.map((r, i) =>
            r.opportunities.map((o) => {
              const j = opportunities.indexOf(o)
              const on = i === active
              return (
                <path
                  key={`${r.name}-${o}`}
                  d={`M0 ${y(i, relationships.length)} C50 ${y(i, relationships.length)}, 50 ${y(j, opportunities.length)}, 100 ${y(j, opportunities.length)}`}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  className={cn(
                    'transition-all duration-500 motion-reduce:transition-none',
                    on ? 'stroke-brand opacity-100' : 'stroke-ink opacity-10',
                  )}
                  strokeWidth={on ? 1.75 : 1}
                />
              )
            }),
          )}
        </svg>
        <ul className="flex flex-col justify-between gap-2" aria-label="Opportunities">
          {opportunities.map((o) => {
            const on = current.opportunities.includes(o)
            return (
              <li
                key={o}
                className={cn(
                  'flex min-h-11 items-center rounded-md border px-3 text-[14.5px] transition-colors duration-300',
                  on ? 'border-signal bg-signal text-ink' : 'border-line bg-background text-muted-foreground',
                )}
              >
                {o}
              </li>
            )
          })}
        </ul>
      </div>
      <div className="flex flex-col gap-4 border-t border-line pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" aria-live="polite">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Selected relationship</p>
        <p className="text-2xl font-medium tracking-tight text-ink">{current.name}</p>
        <p className="text-pretty text-[16px] leading-relaxed text-muted-foreground">{current.body}</p>
        <p className="text-[14.5px] leading-relaxed text-ink">
          <span className="font-medium">Connected opportunities: </span>
          {current.opportunities.join(', ')}
        </p>
      </div>
    </div>
  )
}
