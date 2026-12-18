'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { TechLabel } from '@/components/intel/primitives'

const EASE = [0.22, 1, 0.36, 1] as const

const OUTPUTS = [
  { name: 'Articles & FAQs', y: 84 },
  { name: 'Website resources', y: 170 },
  { name: 'YouTube & professional channels', y: 256 },
]
const CHAIN = [
  { name: ['Advisor', 'expertise'], x: 20 },
  { name: ['Educational', 'video series'], x: 170 },
  { name: ['Approved', 'transcripts'], x: 320 },
]
const SINK = { x: 712, y: 170 }

const MODES = [
  { id: 'single', label: 'One recording', body: 'A single answered question becomes a video, a transcript, an article, an FAQ entry and a website resource, each reviewed and approved before publishing.' },
  { id: 'series', label: 'Ongoing series', body: 'Repeated over months, each recording adds to a library of answers around the topics and client segments you want to be known for. That body of expertise is what search and AI systems can find and evaluate over time.' },
] as const

function Draw({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeOpacity={0.38}
      strokeWidth={1}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay, ease: EASE }}
    />
  )
}

export function ContentEngine() {
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('single')
  const reduce = useReducedMotion()
  const series = mode === 'series'
  const current = MODES.find((m) => m.id === mode)!
  const fan = OUTPUTS.map((o) => `M450,170 C480,170 470,${o.y} 500,${o.y}`)
  const join = OUTPUTS.map((o) => `M650,${o.y} C680,${o.y} 676,${SINK.y} ${SINK.x - 14},${SINK.y}`)

  return (
    <figure className="surface-teal on-dark relative overflow-hidden rounded-[4px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <figcaption className="relative flex min-h-11 items-center justify-between gap-4 border-b border-background/12 px-5">
        <TechLabel tone="bright">Content distribution model</TechLabel>
        <TechLabel>Expertise → Discovery</TechLabel>
      </figcaption>

      <div role="radiogroup" aria-label="Production cadence" className="relative flex flex-wrap gap-px border-b border-background/12 bg-background/12">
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
                'flex min-h-12 flex-1 basis-40 items-center gap-3 px-5 py-3 text-left text-[14.5px] font-medium transition-colors',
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
        <svg viewBox="0 0 770 340" className="h-auto w-full" role="presentation">
          <Draw d="M130,170 L170,170" />
          <Draw d="M280,170 L320,170" delay={0.15} />
          <Draw d="M430,170 L450,170" delay={0.3} />
          {fan.map((d, i) => (
            <Draw key={d} d={d} delay={0.4 + i * 0.08} />
          ))}
          {join.map((d, i) => (
            <Draw key={d} d={d} delay={0.7 + i * 0.08} />
          ))}

          {CHAIN.map((c) => (
            <g key={c.x}>
              <rect x={c.x} y={144} width={110} height={52} rx={3} fill="var(--ink)" stroke="currentColor" strokeOpacity={0.32} />
              <text x={c.x + 12} y={166} fill="currentColor" style={{ fontSize: 12.5, fontWeight: 500 }}>
                {c.name[0]}
              </text>
              <text x={c.x + 12} y={183} fill="currentColor" fillOpacity={0.6} style={{ fontSize: 12.5 }}>
                {c.name[1]}
              </text>
            </g>
          ))}

          {OUTPUTS.map((o, i) => (
            <g key={o.name}>
              <rect x={500} y={o.y - 18} width={150} height={36} rx={3} fill="var(--ink)" stroke="currentColor" strokeOpacity={0.3} />
              <circle cx={514} cy={o.y} r={3} fill="var(--signal)" />
              <text x={524} y={o.y + 4} fill="currentColor" style={{ fontSize: 11, fontWeight: 500 }}>
                {o.name}
              </text>
              {Array.from({ length: 8 }, (_, k) => (
                <motion.rect
                  key={k}
                  x={502 + k * 18}
                  y={o.y + 24}
                  width={12}
                  height={4}
                  rx={1}
                  fill="var(--signal)"
                  initial={false}
                  animate={{ opacity: series ? 0.85 : k === 0 ? 0.85 : 0.08 }}
                  transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : series ? i * 0.05 + k * 0.08 : 0, ease: EASE }}
                />
              ))}
            </g>
          ))}

          {[40, 28].map((r, i) => (
            <circle key={r} cx={SINK.x} cy={SINK.y} r={r} fill="none" stroke="currentColor" strokeOpacity={0.15 + i * 0.15} />
          ))}
          <motion.circle cx={SINK.x} cy={SINK.y} fill="var(--signal)" initial={false} animate={{ r: series ? 14 : 8 }} transition={{ duration: reduce ? 0 : 0.6, ease: EASE }} />
          <text x={SINK.x} y={SINK.y + 64} textAnchor="middle" fill="currentColor" fillOpacity={0.9} className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '0.14em' }}>
            Search & AI
          </text>
          <text x={SINK.x} y={SINK.y + 78} textAnchor="middle" fill="currentColor" fillOpacity={0.55} className="font-mono uppercase" style={{ fontSize: 10, letterSpacing: '0.14em' }}>
            discovery
          </text>

          {!reduce
            ? OUTPUTS.map((o, i) => (
                <circle key={o.name} r={2.6} fill="var(--signal)">
                  <animateMotion dur="4.4s" begin={`${i * 1.2}s`} repeatCount="indefinite" path={`M20,170 L450,170 ${fan[i].replace('M450,170', '')} L650,${o.y} ${join[i].replace('M', 'L')}`} />
                </circle>
              ))
            : null}
        </svg>
      </div>

      <ol className="relative flex flex-col px-5 py-5 md:hidden">
        {['Advisor expertise', 'Educational video series', 'Approved transcripts', 'Articles & FAQs', 'Website resources', 'YouTube & professional channels', 'Search & AI discovery opportunities'].map((step, i) => (
          <li key={step} className="flex items-center gap-4 border-b border-background/10 py-3 last:border-b-0">
            <span className="font-mono text-[11px] tabular-nums text-signal">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-[15px] text-background/85">{step}</span>
          </li>
        ))}
      </ol>

      <p aria-live="polite" className="relative max-w-3xl border-t border-background/12 px-5 py-6 text-pretty text-[15.5px] leading-relaxed text-background/75 md:px-8 lg:px-10">
        {current.body}
      </p>
    </figure>
  )
}
