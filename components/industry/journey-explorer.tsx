'use client'

import { useId, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { TechLabel } from '@/components/intel/primitives'

const EASE = [0.22, 1, 0.36, 1] as const

export type JourneyStep = { label: string; phase?: string }
export type JourneyScenario = {
  id: string
  tab: string
  index?: string
  question?: string
  steps: JourneyStep[]
  explanation: string
}

/**
 * Teal diagram that walks one scenario through a sequence of steps.
 * Every scenario is also rendered as plain text below so the content is crawlable and readable without motion.
 */
export function JourneyExplorer({
  label,
  meta = 'Illustrative journey',
  scenarios,
  questionLabel = 'Illustrative research question',
  textSummaryLabel = 'Every journey, as text',
}: {
  label: string
  meta?: string
  scenarios: JourneyScenario[]
  questionLabel?: string
  textSummaryLabel?: string
}) {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const scenario = scenarios[active]
  const count = scenario.steps.length
  const stepDelay = reduce ? 0 : 0.32

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    let next = i
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % scenarios.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + scenarios.length) % scenarios.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = scenarios.length - 1
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <figure className="surface-teal on-dark relative overflow-hidden rounded-[4px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <figcaption className="relative flex min-h-11 items-center justify-between gap-4 border-b border-background/12 px-5">
        <TechLabel tone="bright">{label}</TechLabel>
        <TechLabel>{meta}</TechLabel>
      </figcaption>

      <div role="tablist" aria-label={label} className="relative flex flex-wrap gap-px border-b border-background/12 bg-background/12">
        {scenarios.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              role="tab"
              type="button"
              id={`${baseId}-tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'flex min-h-12 flex-1 basis-40 items-center gap-3 px-5 py-3 text-left text-[14.5px] font-medium transition-colors',
                selected ? 'bg-background/[0.08] text-background' : 'bg-ink text-background/60 hover:bg-background/[0.04] hover:text-background',
              )}
            >
              <span
                aria-hidden="true"
                className={cn('size-1.5 shrink-0 transition-colors', selected ? 'bg-signal' : 'bg-background/25')}
              />
              {s.index ? <span className="font-mono text-[11px] tabular-nums text-background/50">{s.index}</span> : null}
              {s.tab}
            </button>
          )
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${scenario.id}`}
        className="relative flex flex-col gap-10 px-5 py-8 md:px-8 md:py-10 lg:px-10"
      >
        {scenario.question ? (
          <motion.div
            key={`q-${scenario.id}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col gap-3"
          >
            <TechLabel>{questionLabel}</TechLabel>
            <p className="flex items-start gap-3 rounded-[3px] border border-background/20 bg-ink px-4 py-3.5 text-[17px] font-medium leading-snug tracking-tight text-background md:text-[20px]">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 animate-pulse bg-signal" />
              {`\u201C${scenario.question}\u201D`}
            </p>
          </motion.div>
        ) : null}

        <motion.ol
          key={scenario.id}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="relative grid grid-cols-1 gap-0 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:gap-4"
          style={{ '--cols': count } as React.CSSProperties}
          aria-label={`${scenario.tab} journey`}
        >
          {scenario.steps.map((step, i) => {
            const last = i === count - 1
            const showPhase = step.phase && step.phase !== scenario.steps[i - 1]?.phase
            return (
              <li key={`${scenario.id}-${step.label}`} className="relative flex gap-4 pb-8 last:pb-0 md:flex-col md:gap-5 md:pb-0">
                {!last ? (
                  <>
                    <span aria-hidden="true" className="absolute left-[11px] top-6 hidden h-px bg-background/15 md:left-6 md:right-[-1rem] md:top-[11px] md:block" />
                    <motion.span
                      aria-hidden="true"
                      variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
                      transition={{ duration: reduce ? 0 : 0.4, delay: i * stepDelay + 0.15, ease: EASE }}
                      className="absolute left-6 right-[-1rem] top-[11px] hidden h-px origin-left bg-signal md:block"
                    />
                    <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-6 w-px bg-background/15 md:hidden" />
                    <motion.span
                      aria-hidden="true"
                      variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }}
                      transition={{ duration: reduce ? 0 : 0.4, delay: i * stepDelay + 0.15, ease: EASE }}
                      className="absolute bottom-0 left-[11px] top-6 w-px origin-top bg-signal md:hidden"
                    />
                  </>
                ) : null}
                <motion.span
                  aria-hidden="true"
                  variants={{
                    hidden: { scale: 0.6, opacity: 0.3 },
                    show: { scale: 1, opacity: 1 },
                  }}
                  transition={{ duration: reduce ? 0 : 0.35, delay: i * stepDelay, ease: EASE }}
                  className={cn(
                    'relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border',
                    last ? 'border-signal bg-signal' : 'border-background/50 bg-ink',
                  )}
                >
                  {last ? (
                    <span className="absolute inset-[-6px] animate-blip rounded-full border border-signal/60" />
                  ) : (
                    <span className="size-1.5 rounded-full bg-signal" />
                  )}
                </motion.span>
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduce ? 0 : 0.4, delay: i * stepDelay + 0.05, ease: EASE }}
                  className="flex min-w-0 flex-col gap-1.5 pt-0.5 md:pt-0"
                >
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-background/45">
                    {String(i + 1).padStart(2, '0')}
                    {showPhase ? <span className="text-signal">{` \u00B7 ${step.phase}`}</span> : null}
                  </span>
                  <span className={cn('text-pretty text-[15.5px] font-medium leading-snug', last ? 'text-background' : 'text-background/85')}>
                    {step.label}
                  </span>
                </motion.div>
              </li>
            )
          })}
        </motion.ol>

        <motion.p
          key={`e-${scenario.id}`}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: reduce ? 0 : 0.2 }}
          aria-live="polite"
          className="max-w-3xl border-t border-background/12 pt-6 text-pretty text-[15.5px] leading-relaxed text-background/70"
        >
          {scenario.explanation}
        </motion.p>
      </div>

      <details className="group relative border-t border-background/12">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-background/55 transition-colors hover:text-background [&::-webkit-details-marker]:hidden">
          {textSummaryLabel}
          <span aria-hidden="true" className="text-[15px] transition-transform duration-200 group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="grid grid-cols-1 gap-6 px-5 pb-6 md:grid-cols-2">
          {scenarios.map((s) => (
            <div key={s.id} className="flex flex-col gap-2">
              <p className="text-[15px] font-medium text-background">{s.tab}</p>
              {s.question ? <p className="text-[14px] text-background/60">{`\u201C${s.question}\u201D`}</p> : null}
              <p className="text-[14px] leading-relaxed text-background/70">{s.steps.map((st) => st.label).join(' \u2192 ')}</p>
            </div>
          ))}
        </div>
      </details>
    </figure>
  )
}
