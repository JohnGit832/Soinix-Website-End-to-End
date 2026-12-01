'use client'

import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { TechLabel } from '@/components/intel/primitives'

const EASE = [0.22, 1, 0.36, 1] as const

function Draw({ d, delay = 0, dim = false, dashed = false }: { d: string; delay?: number; dim?: boolean; dashed?: boolean }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeOpacity={dim ? 0.18 : 0.38}
      strokeWidth={1}
      strokeDasharray={dashed ? '3 5' : undefined}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    />
  )
}

function Traveler({ path, dur = 3.2, begin = 0, r = 2.6 }: { path: string; dur?: number; begin?: number; r?: number }) {
  return (
    <circle r={r} fill="var(--signal)">
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
    </circle>
  )
}

function Label({ x, y, children, anchor = 'middle', bright = false }: { x: number; y: number; children: React.ReactNode; anchor?: 'start' | 'middle' | 'end'; bright?: boolean }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="currentColor"
      fillOpacity={bright ? 0.9 : 0.55}
      className="font-mono uppercase"
      style={{ fontSize: 10.5, letterSpacing: '0.14em' }}
    >
      {children}
    </text>
  )
}

function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

/** Frame for hero diagrams: a teal panel, an SVG for md+, an ordered list on mobile. */
export function DiagramFrame({
  label,
  meta,
  steps,
  children,
}: {
  label: string
  meta?: string
  steps: string[]
  children: React.ReactNode
}) {
  return (
    <figure className="surface-teal on-dark relative overflow-hidden rounded-[4px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <figcaption className="relative flex min-h-11 items-center justify-between gap-4 border-b border-background/12 px-5">
        <TechLabel tone="bright">{label}</TechLabel>
        {meta ? <TechLabel>{meta}</TechLabel> : null}
      </figcaption>
      <div className="relative hidden px-4 py-6 text-background md:block lg:px-8 lg:py-8" aria-hidden="true">
        {children}
      </div>
      <ol className="relative flex flex-col px-5 py-5 md:sr-only">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-4 border-b border-background/10 py-3 last:border-b-0">
            <span className="font-mono text-[11px] tabular-nums text-signal">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-[15px] text-background/85">{step}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

const PAID_CHANNELS = [
  { name: 'Meta Ads', role: 'Demand creation', y: 70 },
  { name: 'YouTube Ads', role: 'Education · familiarity', y: 170 },
  { name: 'Google Ads', role: 'Intent capture', y: 270 },
]
const PAID_STAGES = [
  { x: 430, label: ['Attention', '+ Intent'] },
  { x: 530, label: ['Education'] },
  { x: 630, label: ['Qualification'] },
  { x: 725, label: ['Qualified', 'Conversation'] },
]

export function PaidFlowDiagram() {
  const reduce = useReducedMotion()
  const marketDots = Array.from({ length: 16 }, (_, i) => {
    const a = seeded(i) * Math.PI * 2
    const r = 8 + seeded(i + 40) * 30
    return { x: 60 + Math.cos(a) * r, y: 170 + Math.sin(a) * r }
  })
  const inPaths = PAID_CHANNELS.map((c) => `M100,170 C160,170 150,${c.y} 190,${c.y}`)
  const outPaths = PAID_CHANNELS.map((c) => `M310,${c.y} C370,${c.y} 360,170 423,170`)
  const line = 'M437,170 L718,170'
  return (
    <svg viewBox="0 0 770 340" className="h-auto w-full" role="presentation">
      {[0, 0.9, 1.8].map((delay) => (
        <circle key={delay} cx={60} cy={170} r={14} fill="none" stroke="var(--signal)" strokeOpacity={0.5} className="animate-blip" style={{ animationDelay: `${delay}s` }} />
      ))}
      {marketDots.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={1.8} fill="currentColor" fillOpacity={0.55} />
      ))}
      <circle cx={60} cy={170} r={4} fill="var(--signal)" />
      <Label x={60} y={236}>Market</Label>

      {inPaths.map((d, i) => (
        <Draw key={d} d={d} delay={0.1 * i} />
      ))}
      {outPaths.map((d, i) => (
        <Draw key={d} d={d} delay={0.4 + 0.1 * i} />
      ))}
      <Draw d={line} delay={0.8} />

      {PAID_CHANNELS.map((c) => (
        <g key={c.name}>
          <rect x={190} y={c.y - 24} width={120} height={48} rx={3} fill="var(--ink)" stroke="currentColor" strokeOpacity={0.3} />
          <text x={202} y={c.y - 3} fill="currentColor" style={{ fontSize: 13, fontWeight: 500 }}>
            {c.name}
          </text>
          <text x={202} y={c.y + 13} fill="currentColor" fillOpacity={0.55} className="font-mono" style={{ fontSize: 9.5, letterSpacing: '0.06em' }}>
            {c.role}
          </text>
        </g>
      ))}

      {PAID_STAGES.map((s, i) => (
        <g key={s.x}>
          <circle cx={s.x} cy={170} r={i === PAID_STAGES.length - 1 ? 8 : 6} fill={i === PAID_STAGES.length - 1 ? 'var(--signal)' : 'var(--ink)'} stroke="currentColor" strokeOpacity={0.7} />
          {s.label.map((l, li) => (
            <Label key={l} x={s.x} y={200 + li * 14} bright={i === PAID_STAGES.length - 1}>
              {l}
            </Label>
          ))}
        </g>
      ))}

      {!reduce ? (
        <>
          {PAID_CHANNELS.map((c, i) => (
            <Traveler key={c.name} path={`${inPaths[i]} L310,${c.y} ${outPaths[i].replace('M', 'L')} L718,170`} dur={5.2} begin={i * 1.6} />
          ))}
        </>
      ) : null}
    </svg>
  )
}

export function DirectFunnelDiagram() {
  const reduce = useReducedMotion()
  const universe = Array.from({ length: 84 }, (_, i) => {
    const col = i % 12
    const row = Math.floor(i / 12)
    return { x: 34 + col * 17 + seeded(i) * 8, y: 60 + row * 34 + seeded(i + 99) * 14 }
  })
  const prioritized = Array.from({ length: 12 }, (_, i) => ({ x: 330 + (i % 3) * 34, y: 116 + Math.floor(i / 3) * 34 }))
  const priority = [120, 170, 220].map((y) => ({ x: 570, y }))
  const access = { x: 712, y: 170 }
  return (
    <svg viewBox="0 0 770 340" className="h-auto w-full" role="presentation">
      {universe.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2} fill="currentColor" fillOpacity={i % 7 === 0 ? 0.75 : 0.22} />
      ))}
      <Label x={130} y={318}>Opportunity Universe</Label>

      <motion.line
        x1={286}
        x2={286}
        y1={44}
        y2={290}
        stroke="var(--signal)"
        strokeOpacity={0.7}
        strokeDasharray="2 6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE }}
      />
      <Label x={286} y={32} bright>Market Intelligence</Label>

      {prioritized.map((p, i) => (
        <g key={i}>
          <Draw d={`M286,${p.y} L${p.x - 4},${p.y}`} dim delay={0.3 + i * 0.03} />
          <circle cx={p.x} cy={p.y} r={3} fill="currentColor" fillOpacity={0.8} />
        </g>
      ))}
      <Label x={364} y={318}>Prioritized Accounts</Label>

      {prioritized.map((p, i) => {
        const t = priority[i % 3]
        return <Draw key={`pp-${i}`} d={`M${p.x + 4},${p.y} C470,${p.y} 470,${t.y} ${t.x - 8},${t.y}`} dim delay={0.6 + i * 0.03} />
      })}
      {priority.map((p) => (
        <g key={p.y}>
          <Draw d={`M${p.x + 8},${p.y} C640,${p.y} 640,${access.y} ${access.x - 14},${access.y}`} delay={0.9} />
          <circle cx={p.x} cy={p.y} r={7} fill="var(--ink)" stroke="var(--signal)" />
          <circle cx={p.x} cy={p.y} r={2.5} fill="var(--signal)" />
        </g>
      ))}
      <Label x={570} y={318}>Priority Relationships</Label>

      <circle cx={access.x} cy={access.y} r={14} fill="none" stroke="var(--signal)" strokeOpacity={0.6} className="animate-blip" />
      <circle cx={access.x} cy={access.y} r={10} fill="var(--signal)" />
      <Label x={access.x} y={318} bright>Access</Label>

      {!reduce
        ? priority.map((p, i) => (
            <Traveler key={p.y} path={`M290,${prioritized[i * 4].y} L${prioritized[i * 4].x},${prioritized[i * 4].y} C470,${prioritized[i * 4].y} 470,${p.y} ${p.x},${p.y} C640,${p.y} 640,${access.y} ${access.x},${access.y}`} dur={4.4} begin={i * 1.4} />
          ))
        : null}
    </svg>
  )
}

const ORGANIC_SURFACES = [
  { name: 'AI Answers', y: 60 },
  { name: 'Search', y: 135 },
  { name: 'Content', y: 210 },
  { name: 'Third-Party Authority', y: 285 },
]

export function OrganicDiscoveryDiagram() {
  const reduce = useReducedMotion()
  const entity = { x: 540, y: 172 }
  const toSurface = ORGANIC_SURFACES.map((s) => `M132,172 C190,172 190,${s.y} 230,${s.y}`)
  const toEntity = ORGANIC_SURFACES.map((s) => `M400,${s.y} C460,${s.y} 460,${entity.y} ${entity.x - 34},${entity.y}`)
  return (
    <svg viewBox="0 0 770 340" className="h-auto w-full" role="presentation">
      <rect x={20} y={146} width={112} height={52} rx={3} fill="var(--ink)" stroke="currentColor" strokeOpacity={0.35} />
      <text x={34} y={168} fill="currentColor" style={{ fontSize: 13, fontWeight: 500 }}>
        A prospect
      </text>
      <text x={34} y={185} fill="currentColor" fillOpacity={0.6} style={{ fontSize: 13 }}>
        asks a question
      </text>

      {toSurface.map((d, i) => (
        <Draw key={d} d={d} delay={i * 0.08} />
      ))}
      {toEntity.map((d, i) => (
        <Draw key={d} d={d} delay={0.4 + i * 0.08} />
      ))}

      {ORGANIC_SURFACES.map((s) => (
        <g key={s.name}>
          <rect x={230} y={s.y - 18} width={170} height={36} rx={3} fill="var(--ink)" stroke="currentColor" strokeOpacity={0.3} />
          <circle cx={246} cy={s.y} r={3} fill="var(--signal)" />
          <text x={258} y={s.y + 4.5} fill="currentColor" style={{ fontSize: 13, fontWeight: 500 }}>
            {s.name}
          </text>
        </g>
      ))}

      {[46, 34, 22].map((r, i) => (
        <circle key={r} cx={entity.x} cy={entity.y} r={r} fill="none" stroke="currentColor" strokeOpacity={0.15 + i * 0.15} />
      ))}
      <circle cx={entity.x} cy={entity.y} r={10} fill="var(--signal)" />
      <Label x={entity.x} y={246} bright>Your Entity</Label>
      <Label x={entity.x} y={260}>Clear · Credible · Cited</Label>

      <Draw d={`M${entity.x + 46},${entity.y} L700,${entity.y}`} delay={0.9} />
      <circle cx={712} cy={entity.y} r={8} fill="var(--ink)" stroke="var(--signal)" />
      <Label x={712} y={206} bright>Qualified</Label>
      <Label x={712} y={220} bright>Discovery</Label>

      {!reduce
        ? ORGANIC_SURFACES.map((s, i) => (
            <Traveler key={s.name} path={`${toSurface[i]} L400,${s.y} ${toEntity[i].replace('M', 'L')}`} dur={4} begin={i * 1} />
          ))
        : null}
    </svg>
  )
}

/** Compact glyphs that express each capability's logic: expansion, narrowing, convergence. */
export function PathGlyph({ kind, className }: { kind: 'paid' | 'direct' | 'organic'; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 240 140" className={cn('h-auto w-full text-background', className)} aria-hidden="true">
      {kind === 'paid' ? (
        <>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2
            const x = 120 + Math.cos(a) * 92
            const y = 70 + Math.sin(a) * 52
            return (
              <g key={i}>
                <Draw d={`M120,70 L${x},${y}`} dim delay={i * 0.04} />
                <circle cx={x} cy={y} r={2.2} fill="currentColor" fillOpacity={0.6} />
              </g>
            )
          })}
          {[0, 0.8, 1.6].map((d) => (
            <circle key={d} cx={120} cy={70} r={12} fill="none" stroke="var(--signal)" strokeOpacity={0.7} className="animate-blip" style={{ animationDelay: `${d}s` }} />
          ))}
          <circle cx={120} cy={70} r={6} fill="var(--signal)" />
        </>
      ) : null}
      {kind === 'direct' ? (
        <>
          {Array.from({ length: 36 }, (_, i) => (
            <circle key={i} cx={16 + (i % 6) * 13} cy={22 + Math.floor(i / 6) * 19} r={1.8} fill="currentColor" fillOpacity={i % 5 === 0 ? 0.85 : 0.2} />
          ))}
          {[22, 60, 117].map((y, i) => (
            <Draw key={y} d={`M${16 + (i * 2 % 6) * 13},${y} C130,${y} 130,70 168,70`} delay={i * 0.15} />
          ))}
          <Draw d="M168,70 L214,70" delay={0.5} />
          <circle cx={168} cy={70} r={4} fill="currentColor" />
          <circle cx={218} cy={70} r={7} fill="var(--signal)" />
          {!reduce ? <Traveler path="M16,60 C130,60 130,70 168,70 L218,70" dur={2.8} /> : null}
        </>
      ) : null}
      {kind === 'organic' ? (
        <>
          {[52, 36, 20].map((r, i) => (
            <circle key={r} cx={120} cy={70} r={r} fill="none" stroke="currentColor" strokeOpacity={0.12 + i * 0.12} />
          ))}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + 0.3
            const x = 120 + Math.cos(a) * 104
            const y = 70 + Math.sin(a) * 60
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={2.2} fill="currentColor" fillOpacity={0.6} />
                {!reduce ? <Traveler path={`M${x},${y} L120,70`} dur={3.2} begin={i * 0.4} r={2} /> : null}
              </g>
            )
          })}
          <circle cx={120} cy={70} r={7} fill="var(--signal)" />
        </>
      ) : null}
    </svg>
  )
}
