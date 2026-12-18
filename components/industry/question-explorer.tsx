'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TechLabel } from '@/components/intel/primitives'

const EASE = [0.22, 1, 0.36, 1] as const

export type QuestionScenario = { id: string; tab: string; question: string }
export type DiscoverySignal = { name: string; body: string }

/**
 * Stylized, clearly illustrative search moment. It never shows results or firms: it shows which
 * signals help a firm become a credible, citable answer to the selected question.
 */
export function QuestionExplorer({
  label,
  scenarios,
  signals,
}: {
  label: string
  scenarios: QuestionScenario[]
  signals: DiscoverySignal[]
}) {
  const [active, setActive] = useState(0)
  const [typed, setTyped] = useState(scenarios[0].question.length)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [started, setStarted] = useState(false)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const question = scenarios[active].question

  useEffect(() => {
    if (inView && !started) setStarted(true)
  }, [inView, started])

  useEffect(() => {
    if (!started) return
    if (reduce) {
      setTyped(question.length)
      return
    }
    setTyped(0)
    let i = 0
    const timer = window.setInterval(() => {
      i += 2
      setTyped(Math.min(i, question.length))
      if (i >= question.length) window.clearInterval(timer)
    }, 22)
    return () => window.clearInterval(timer)
  }, [question, started, reduce])

  const done = typed >= question.length

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    let next = i
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % scenarios.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + scenarios.length) % scenarios.length
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <figure ref={ref} className="surface-teal on-dark relative overflow-hidden rounded-[4px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-fine" />
      <figcaption className="relative flex min-h-11 items-center justify-between gap-4 border-b border-background/12 px-5">
        <TechLabel tone="bright">{label}</TechLabel>
        <TechLabel>Illustrative search</TechLabel>
      </figcaption>

      <div role="tablist" aria-label={`${label}: audiences`} className="relative flex flex-wrap gap-px border-b border-background/12 bg-background/12">
        {scenarios.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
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
              <span aria-hidden="true" className={cn('size-1.5 shrink-0', selected ? 'bg-signal' : 'bg-background/25')} />
              {s.tab}
            </button>
          )
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${scenarios[active].id}`}
        className="relative grid grid-cols-1 gap-10 px-5 py-8 md:px-8 md:py-10 lg:grid-cols-12 lg:gap-12 lg:px-10"
      >
        <div className="flex flex-col gap-4 lg:col-span-6">
          <TechLabel>A prospective client asks</TechLabel>
          <div className="flex items-start gap-3 rounded-[3px] border border-background/25 bg-ink px-4 py-4">
            <Search aria-hidden="true" className="mt-1 size-4 shrink-0 text-background/55" />
            <p className="min-h-[3.5em] text-[18px] font-medium leading-snug tracking-tight text-background md:text-[20px]">
              <span className="sr-only">{question}</span>
              <span aria-hidden="true">
                {question.slice(0, typed)}
                <span className={cn('ml-0.5 inline-block h-[1.05em] w-px translate-y-[3px] bg-signal', done ? 'animate-pulse' : '')} />
              </span>
            </p>
          </div>
          <p className="text-[13.5px] leading-relaxed text-background/50">
            An illustrative question, not a real AI response. No one can guarantee inclusion in AI answers.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          <TechLabel>What makes a firm a credible answer</TechLabel>
          <ol className="flex flex-col border-t border-background/12">
            {signals.map((s, i) => (
              <motion.li
                key={`${question}-${s.name}`}
                initial={reduce ? false : { opacity: 0.25 }}
                animate={{ opacity: done || reduce ? 1 : 0.25 }}
                transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.18, ease: EASE }}
                className="flex items-start gap-4 border-b border-background/12 py-4"
              >
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ backgroundColor: done || reduce ? 'var(--signal)' : 'rgba(0,0,0,0)' }}
                  transition={{ duration: 0.3, delay: reduce ? 0 : i * 0.18 }}
                  className="mt-1.5 size-2 shrink-0 ring-1 ring-background/40"
                />
                <span className="flex flex-col gap-1">
                  <span className="text-[15.5px] font-medium text-background">{s.name}</span>
                  <span className="text-pretty text-[14px] leading-relaxed text-background/60">{s.body}</span>
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative border-t border-background/12 px-5 py-4">
        <TechLabel>Other questions this audience asks</TechLabel>
        <ul className="mt-2 flex flex-col gap-1.5">
          {scenarios.map((s) => (
            <li key={s.id} className="text-[14px] text-background/65">{`${s.tab}: \u201C${s.question}\u201D`}</li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
