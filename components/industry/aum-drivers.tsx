'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { TechLabel } from '@/components/intel/primitives'

const EASE = [0.22, 1, 0.36, 1] as const

type Driver = { name: string; note: string; organic: boolean; outflow?: boolean; support?: string }

const DRIVERS: Driver[] = [
  { name: 'Market appreciation', note: 'Asset values move with markets.', organic: false },
  { name: 'Acquisitions', note: 'Assets arrive through practice or firm transactions.', organic: false },
  { name: 'New households', note: 'New client relationships bring new assets.', organic: true, support: 'Organic discovery, COI introductions and direct relationship development.' },
  { name: 'Additional assets', note: 'Existing households consolidate held-away assets.', organic: true, support: 'Client education and timely conversations around liquidity events and transitions.' },
  { name: 'Client outflows', note: 'Withdrawals, departures and transfers out.', organic: true, outflow: true, support: 'Consistent engagement and education that keep relationships active.' },
]

const MODES = [
  { id: 'total', label: 'Total AUM movement', sink: ['Total AUM', 'change'], body: 'Total AUM blends everything: market performance, acquisitions, new relationships, additional assets and outflows. A rising balance can hide flat client growth.' },
  { id: 'organic', label: 'Organic growth', sink: ['Organic growth', 'net new assets'], body: 'Organic growth separates market movement and acquisitions. What remains is the result of relationships: new households and additional assets, less client outflows. This is where distribution can contribute.' },
] as const

const Y = [56, 120, 184, 248, 312]
const SINK = { x: 600, y: 184 }

export function AumDrivers() {
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('total')
  const reduce = useReducedMotion()
  const organic = mode === 'organic'
  const current = MODES.find((m) => m.id === mode)!

  return (
    <figure className="surface-teal on-dark relative overflow-hidden rounded-[4px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <figcaption className="relative flex min-h-11 items-center justify-between gap-4 border-b border-background/12 px-5">
        <TechLabel tone="bright">What drives AUM growth?</TechLabel>
        <TechLabel>Conceptual model · no data</TechLabel>
      </figcaption>

      <div role="radiogroup" aria-label="View" className="relative flex flex-wrap gap-px border-b border-background/12 bg-background/12">
        {MODES.map((m) => {
          const selected = m.id === mode
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setMode(m.id)}
              className={cn(
                'flex min-h-12 flex-1 basis-48 items-center gap-3 px-5 py-3 text-left text-[14.5px] font-medium transition-colors',
                selected ? 'bg-background/[0.08] text-background' : 'bg-ink text-background/60 hover:bg-background/[0.04] hover:text-background',
              )}
            >
              <span aria-hidden="true" className={cn('size-1.5 shrink-0', selected ? 'bg-signal' : 'bg-background/25')} />
              {m.label}
            </button>
          )
        })}
      </div>

      <div aria-hidden="true" className="relative hidden px-4 py-6 text-background md:block lg:px-8 lg:py-8">
        <svg viewBox="0 0 770 368" className="h-auto w-full" role="presentation">
          {organic ? (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <rect x={14} y={30} width={262} height={116} rx={3} fill="none" stroke="currentColor" strokeOpacity={0.25} strokeDasharray="3 5" />
              <text x={290} y={92} fill="currentColor" fillOpacity={0.5} className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '0.14em' }}>
                Separated from organic growth
              </text>
            </motion.g>
          ) : null}

          {DRIVERS.map((d, i) => {
            const y = Y[i]
            const path = d.outflow
              ? `M${SINK.x - 30},${SINK.y + 10} C430,${SINK.y + 10} 420,${y} 262,${y}`
              : `M262,${y} C420,${y} 430,${SINK.y} ${SINK.x - 30},${SINK.y}`
            const lit = !organic || d.organic
            return (
              <g key={d.name}>
                <motion.path
                  d={path}
                  fill="none"
                  stroke={d.outflow ? 'currentColor' : 'currentColor'}
                  strokeWidth={1}
                  strokeDasharray={d.outflow ? '3 5' : undefined}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  animate={{ strokeOpacity: lit ? 0.45 : 0.1 }}
                  transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
                />
                <motion.g animate={{ opacity: lit ? 1 : 0.3 }} transition={{ duration: 0.45, ease: EASE }}>
                  <rect x={28} y={y - 24} width={234} height={48} rx={3} fill="var(--ink)" stroke={organic && d.organic ? 'var(--signal)' : 'currentColor'} strokeOpacity={organic && d.organic ? 0.8 : 0.3} />
                  <text x={42} y={y - 3} fill="currentColor" style={{ fontSize: 13, fontWeight: 500 }}>
                    {d.outflow ? '\u2212 ' : '+ '}
                    {d.name}
                  </text>
                  <text x={42} y={y + 13} fill="currentColor" fillOpacity={0.55} style={{ fontSize: 10.5 }}>
                    {d.note}
                  </text>
                </motion.g>
                {!reduce && lit ? (
                  <circle r={2.6} fill="var(--signal)">
                    <animateMotion dur="3.6s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={path} />
                  </circle>
                ) : null}
              </g>
            )
          })}

          {[46, 34, 22].map((r, i) => (
            <circle key={r} cx={SINK.x} cy={SINK.y} r={r} fill="none" stroke="currentColor" strokeOpacity={0.15 + i * 0.15} />
          ))}
          <circle cx={SINK.x} cy={SINK.y} r={10} fill="var(--signal)" />
          <motion.g key={mode} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            <text x={SINK.x} y={SINK.y + 74} textAnchor="middle" fill="currentColor" fillOpacity={0.9} className="font-mono uppercase" style={{ fontSize: 10.5, letterSpacing: '0.14em' }}>
              {current.sink[0]}
            </text>
            <text x={SINK.x} y={SINK.y + 88} textAnchor="middle" fill="currentColor" fillOpacity={0.55} className="font-mono uppercase" style={{ fontSize: 10.5, letterSpacing: '0.14em' }}>
              {current.sink[1]}
            </text>
          </motion.g>
        </svg>
      </div>

      <ul className="relative flex flex-col px-5 py-5 md:hidden">
        {DRIVERS.map((d) => {
          const lit = !organic || d.organic
          return (
            <li key={d.name} className={cn('flex items-start gap-4 border-b border-background/10 py-3 transition-opacity last:border-b-0', lit ? 'opacity-100' : 'opacity-45')}>
              <span aria-hidden="true" className={cn('mt-1.5 size-2 shrink-0', organic && d.organic ? 'bg-signal' : 'bg-background/30')} />
              <span className="flex flex-col gap-0.5">
                <span className="text-[15px] font-medium text-background">{`${d.outflow ? '\u2212' : '+'} ${d.name}`}</span>
                <span className="text-[13.5px] text-background/60">{lit ? d.note : 'Separated from organic growth.'}</span>
              </span>
            </li>
          )
        })}
      </ul>

      <div className="relative grid grid-cols-1 gap-6 border-t border-background/12 px-5 py-6 md:px-8 lg:grid-cols-12 lg:px-10">
        <p aria-live="polite" className="text-pretty text-[15.5px] leading-relaxed text-background/75 lg:col-span-5">
          {current.body}
        </p>
        <dl className="flex flex-col gap-3 lg:col-span-7">
          <TechLabel>Where distribution can contribute</TechLabel>
          {DRIVERS.filter((d) => d.support).map((d) => (
            <div key={d.name} className={cn('grid grid-cols-1 gap-1 border-t border-background/12 pt-3 transition-opacity sm:grid-cols-[11rem_1fr] sm:gap-4', organic ? 'opacity-100' : 'opacity-60')}>
              <dt className="text-[14.5px] font-medium text-background">{d.name}</dt>
              <dd className="text-[14px] leading-relaxed text-background/65">{d.support}</dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  )
}
