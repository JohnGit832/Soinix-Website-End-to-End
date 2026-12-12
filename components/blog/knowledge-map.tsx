'use client'

import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

type Node = { id: string; label: string; x: number; y: number; kind: 'hub' | 'distribution' | 'industry' | 'topic' }

const NODES: Node[] = [
  { id: 'hub', label: 'Modern Distribution', x: 240, y: 200, kind: 'hub' },
  { id: 'organic', label: 'Organic', x: 120, y: 92, kind: 'distribution' },
  { id: 'paid', label: 'Paid', x: 372, y: 108, kind: 'distribution' },
  { id: 'direct', label: 'Direct', x: 250, y: 330, kind: 'distribution' },
  { id: 'wm', label: 'Wealth Mgmt', x: 52, y: 214, kind: 'industry' },
  { id: 'fa', label: 'Advisors', x: 412, y: 236, kind: 'industry' },
  { id: 'ins', label: 'Insurance', x: 92, y: 330, kind: 'industry' },
  { id: 'b2b', label: 'B2B', x: 410, y: 340, kind: 'industry' },
  { id: 'aeo', label: 'AEO', x: 56, y: 36, kind: 'topic' },
  { id: 'seo', label: 'SEO', x: 196, y: 30, kind: 'topic' },
  { id: 'meta', label: 'Meta Ads', x: 318, y: 38, kind: 'topic' },
  { id: 'yt', label: 'YouTube', x: 448, y: 154, kind: 'topic' },
  { id: 'tam', label: 'TAM Mapping', x: 172, y: 384, kind: 'topic' },
  { id: 'email', label: 'Cold Email', x: 336, y: 392, kind: 'topic' },
]

const EDGES: [string, string][] = [
  ['hub', 'organic'], ['hub', 'paid'], ['hub', 'direct'],
  ['organic', 'aeo'], ['organic', 'seo'], ['organic', 'wm'],
  ['paid', 'meta'], ['paid', 'yt'], ['paid', 'fa'],
  ['direct', 'tam'], ['direct', 'email'], ['direct', 'ins'], ['direct', 'b2b'],
  ['hub', 'wm'], ['hub', 'fa'], ['hub', 'ins'], ['hub', 'b2b'],
]

const CLUSTERS: string[][] = [
  ['hub', 'organic', 'aeo', 'seo', 'wm'],
  ['hub', 'paid', 'meta', 'yt', 'fa'],
  ['hub', 'direct', 'tam', 'email', 'ins', 'b2b'],
]

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]))

/** Topics, industries and channels as one connected system. Cycles through each distribution cluster. */
export function KnowledgeMap() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setStep((s) => (s + 1) % CLUSTERS.length), 3200)
    return () => clearInterval(t)
  }, [reduce])

  const active = new Set(CLUSTERS[step])

  return (
    <figure className="relative w-full">
      <svg viewBox="0 0 480 420" className="h-auto w-full text-background" role="img" aria-label="Map connecting distribution channels, industries and topics covered in the Soinix library">
        {EDGES.map(([a, b]) => {
          const on = active.has(a) && active.has(b)
          return (
            <line
              key={`${a}-${b}`}
              x1={byId[a].x}
              y1={byId[a].y}
              x2={byId[b].x}
              y2={byId[b].y}
              stroke="currentColor"
              strokeOpacity={on ? 0.75 : 0.14}
              strokeWidth={on ? 1.25 : 1}
              strokeDasharray={on ? undefined : '3 4'}
              className="transition-[stroke-opacity] duration-700"
            />
          )
        })}
        {NODES.map((n) => {
          const on = active.has(n.id)
          const r = n.kind === 'hub' ? 9 : n.kind === 'distribution' ? 6 : 3.5
          const anchor = n.x > 380 ? 'end' : n.x < 100 ? 'start' : 'middle'
          return (
            <g key={n.id} className="transition-opacity duration-700" opacity={on ? 1 : 0.5}>
              {n.kind !== 'topic' && n.kind !== 'industry' ? (
                <circle cx={n.x} cy={n.y} r={r + 7} fill="none" stroke="currentColor" strokeOpacity={on ? 0.35 : 0.1} />
              ) : null}
              <rect
                x={n.x - r}
                y={n.y - r}
                width={r * 2}
                height={r * 2}
                fill={on ? 'currentColor' : 'var(--ink)'}
                stroke="currentColor"
                strokeOpacity={0.6}
                transform={n.kind === 'industry' ? `rotate(45 ${n.x} ${n.y})` : undefined}
              />
              <text
                x={n.x}
                y={n.y + (n.y > 360 ? 22 : -14)}
                textAnchor={anchor}
                className="font-mono text-[10px] uppercase tracking-[0.12em]"
                fill="currentColor"
                fillOpacity={on ? 0.95 : 0.55}
              >
                {n.label}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/55">
        <span className="flex items-center gap-2"><span aria-hidden="true" className="size-2 bg-background" />Distribution</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="size-2 rotate-45 border border-background" />Industry</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="size-1.5 border border-background" />Topic</span>
      </figcaption>
    </figure>
  )
}
