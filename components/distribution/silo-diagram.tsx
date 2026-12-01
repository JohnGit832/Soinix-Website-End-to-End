'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { TechLabel } from '@/components/intel/primitives'

const SILOS = [
  { team: 'Marketing', runs: 'Paid media' },
  { team: 'Sales', runs: 'Outbound' },
  { team: 'Content', runs: 'SEO & articles' },
  { team: 'Founders', runs: 'Relationships' },
  { team: 'Ops', runs: 'Data & CRM' },
]

/** Toggles between isolated channels and a coordinated system around one market. */
export function SiloDiagram() {
  const [coordinated, setCoordinated] = useState(false)
  return (
    <div className="surface-teal on-dark flex flex-col overflow-hidden rounded-[4px]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-background/12 px-5 py-3">
        <TechLabel tone="bright">{coordinated ? 'Coordinated Distribution' : 'Siloed Channels'}</TechLabel>
        <div role="group" aria-label="View" className="flex rounded-[3px] border border-background/20 p-0.5">
          {[
            { label: 'Silos', value: false },
            { label: 'Coordinated', value: true },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              aria-pressed={coordinated === opt.value}
              onClick={() => setCoordinated(opt.value)}
              className={cn(
                'rounded-[2px] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors',
                coordinated === opt.value ? 'bg-signal text-ink' : 'text-background/70 hover:text-background',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-6 p-5 md:p-8">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {SILOS.map((s) => (
            <li
              key={s.team}
              className={cn(
                'flex flex-col gap-2 rounded-[3px] border p-4 transition-all duration-500 ease-[var(--ease-system)]',
                coordinated ? 'border-signal/60 bg-background/[0.06]' : 'border-dashed border-background/20',
              )}
            >
              <span className="text-[16px] font-medium text-background">{s.team}</span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-background/55">{s.runs}</span>
              <span className={cn('font-mono text-[10px] uppercase tracking-[0.1em]', coordinated ? 'text-signal' : 'text-background/40')}>
                {coordinated ? 'Shared accounts · message' : 'Own metrics'}
              </span>
            </li>
          ))}
        </ul>
        <div
          className={cn(
            'flex items-center justify-between gap-4 rounded-[3px] border px-5 py-4 transition-all duration-500',
            coordinated ? 'border-signal bg-signal/10' : 'border-background/12 opacity-50',
          )}
        >
          <span className="text-[17px] font-medium text-background">The market you want to win</span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-background/60">
            {coordinated ? 'One pipeline' : 'Fragmented experience'}
          </span>
        </div>
      </div>
    </div>
  )
}
